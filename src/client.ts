import { Buffer } from 'node:buffer'
import { fromResponse, KohaError } from './errors.ts'
import type { Schemas } from './schemas.ts'

const PAGE_SIZE = 100
// Koha is restarting, or a server in front of it is: a read may be sent again after these milliseconds.
const AWAY = new Set([502, 503, 504])
const WAITS = [500, 2000]

/** How to sign in. Without it only the public endpoints (`/public/...`) can be read. */
export type SignIn = { clientId: string; clientSecret: string } | { user: string; password: string }

export type KohaOptions = {
  /** How long to wait for each answer, in milliseconds. Default: 60,000. */
  timeout?: number
  /** Another `fetch`, for example one that goes through a proxy. It must respect `redirect: 'manual'`. */
  fetch?: typeof fetch
  /** Waits before a read is sent again. For tests. */
  sleep?: (milliseconds: number) => Promise<unknown>
}

type Value = string | number | boolean | null | undefined
/** Parameters of a request. Objects are sent as JSON; undefined and null are left out. */
export type Params = Record<string, Value | object>

export type RequestOptions = {
  params?: Params
  /** Sent as JSON. */
  body?: unknown
  /** Related records Koha should add, such as `'library,extended_attributes'`. */
  embed?: string
  /** The format wanted. Default: `application/json`. For MARC: `application/marcxml+xml`, `application/marc-in-json`, `application/marc`. */
  accept?: string
}

const CONTAINS = Symbol('contains')
export type Contains = { readonly [CONTAINS]: string }
/** Matches a part of the value instead of the whole of it: `list({ title: contains('history') })`. */
export const contains = (text: string): Contains => ({ [CONTAINS]: text })
const condition = (value: unknown): unknown =>
  typeof value === 'object' && value !== null && CONTAINS in value ? { '-like': `%${String(value[CONTAINS]).replace(/[\\%_]/g, '\\$&')}%` } : value

/** Fields and the value each must have. A field of an embedded record is written `'library.name'`. */
export type Filter<Row> = { [Field in keyof Row]?: Row[Field] | Contains | Record<string, unknown> } & Record<string, unknown>

export type ListOptions = {
  /** Any query Koha's API understands, for what fields cannot say: `{ due_date: { '<': '2027-01-01' } }`. */
  q?: Record<string, unknown>
  /** Stop after this many rows. Default: every row. */
  limit?: number
  /** Such as `'+surname,-patron_id'`. Default: the record's own number, so that no row is repeated or missed. */
  orderBy?: string
  embed?: string
}

/** The address of a Koha from whatever was pasted: a bare host, or the full address of any Koha page. */
export function cleanUrl(text: string): string {
  let address = text.trim()
  if (!address.includes('://')) address = `https://${address}`
  if (!/^https?:\/\//i.test(address) || !URL.canParse(address)) {
    throw new KohaError(`This is not a web address: ${address}`, 'Example: https://staff.library.example.org')
  }
  const url = new URL(address)
  if (url.username || url.password) throw new KohaError('Leave the user name and password out of the address.', 'Give them as { user, password }.')
  const path = url.pathname.split(/\/(?:cgi-bin|api\/v1|intranet-tmpl|opac-tmpl)(?:\/|$)/)[0] ?? ''
  return url.origin + path.replace(/\/+$/, '')
}

/** One Koha: `new Koha('https://staff.library.example.org', { clientId, clientSecret })`. */
export class Koha {
  readonly url: string
  readonly patrons: Collection<Schemas['patron']>
  readonly items: Collection<Schemas['item']>
  readonly biblios: Collection<Schemas['biblio']>
  readonly holds: Collection<Schemas['hold']>
  readonly checkouts: Collection<Schemas['checkout']>
  readonly libraries: Collection<Schemas['library']>
  // Private to the class at run time too: the secret must not appear when the client is logged.
  readonly #signIn: SignIn | undefined
  readonly #timeout: number
  readonly #fetch: typeof fetch
  readonly #sleep: (milliseconds: number) => Promise<unknown>
  #token: { value: string; until: number } | undefined
  #asking: Promise<string> | undefined

  constructor(url: string, signIn?: SignIn, options: KohaOptions = {}) {
    this.url = cleanUrl(url)
    this.#signIn = signIn
    this.#timeout = options.timeout ?? 60_000
    this.#fetch = options.fetch ?? fetch
    this.#sleep = options.sleep ?? ((milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds)))
    this.patrons = new Collection(this, '/patrons', 'patron_id')
    this.items = new Collection(this, '/items', 'item_id')
    this.biblios = new Collection(this, '/biblios', 'biblio_id')
    this.holds = new Collection(this, '/holds', 'hold_id')
    this.checkouts = new Collection(this, '/checkouts', 'checkout_id')
    this.libraries = new Collection(this, '/libraries', 'library_id')
  }

  /** The answer of any GET endpoint: `koha.get<Schemas['vendor']>('/acquisitions/vendors/1')`. The type is your statement, it is not checked. */
  async get<T = unknown>(path: string, params?: Params, options: Pick<RequestOptions, 'embed'> = {}): Promise<T> {
    return json<T>(await this.request('GET', path, { ...options, ...(params && { params }) }))
  }
  async post<T = unknown>(path: string, body?: unknown): Promise<T> {
    return json<T>(await this.request('POST', path, { body }))
  }
  async put<T = unknown>(path: string, body?: unknown): Promise<T> {
    return json<T>(await this.request('PUT', path, { body }))
  }
  async patch<T = unknown>(path: string, body?: unknown): Promise<T> {
    return json<T>(await this.request('PATCH', path, { body }))
  }
  async delete<T = unknown>(path: string): Promise<T> {
    return json<T>(await this.request('DELETE', path))
  }

  /**
   * Sends one request and gives the answer as it came. Throws `KohaError` when Koha refuses it.
   *
   * A GET is sent again, twice at most, when Koha is away for a moment. Nothing that writes is ever sent again.
   */
  async request(method: string, path: string, options: RequestOptions = {}): Promise<Response> {
    const target = cleanPath(path)
    const query = queryOf(options.params ?? {})
    const address = target + (query ? `${target.includes('?') ? '&' : '?'}${query}` : '')
    const headers: Record<string, string> = { Accept: options.accept ?? 'application/json' }
    if (options.embed) headers['x-koha-embed'] = options.embed
    const init: RequestInit = { method, headers }
    if (options.body !== undefined) {
      init.body = JSON.stringify(options.body)
      headers['Content-Type'] = 'application/json'
    }
    let response = await this.#signed(address, init, headers)
    for (const wait of method === 'GET' ? WAITS : []) {
      if (!AWAY.has(response.status)) break
      await this.#sleep(wait)
      response = await this.#signed(address, init, headers)
    }
    if (response.status === 401 && this.#usesKey()) {
      // The token was dropped on the server's side. Koha did nothing with the request, so it is safe to repeat.
      this.#token = undefined
      response = await this.#signed(address, init, headers)
    }
    if (!response.ok) throw fromResponse(response.status, await bodyOf(response), method, target.split('?')[0] ?? target)
    return response
  }

  /**
   * Every row of a list, page by page.
   *
   * Koha gives rows in no fixed order, so without `_order_by` a long list can repeat one row and miss another. The collections
   * (`koha.patrons` and the others) set it for you.
   */
  async *pages<T = unknown>(path: string, params: Params = {}, options: Pick<RequestOptions, 'embed'> = {}): AsyncGenerator<T, void, undefined> {
    const query: Params = { _per_page: PAGE_SIZE, ...params }
    const size = Number(query._per_page)
    let before = ''
    for (let page = 1; ; page++) {
      const response = await this.request('GET', path, { ...options, params: { ...query, _page: page } })
      const rows = await json<unknown>(response)
      if (!Array.isArray(rows)) throw new KohaError(`${path} does not give a list.`, 'Ask for it with get().')
      const total = response.headers.get('x-total-count')
      if (total && /^\d+$/.test(total)) {
        yield* rows as T[]
        if (rows.length === 0 || page * size >= Number(total)) return
        continue
      }
      // Koha does not tell the number of some lists, /biblios among them: those end with a page that is not full.
      // A list that has no pages gives the same rows again.
      const now = JSON.stringify(rows)
      if (now === before) return
      yield* rows as T[]
      if (rows.length !== size) return
      before = now
    }
  }

  /** Checks the key now instead of at the first request. */
  async signIn(): Promise<void> {
    if (this.#usesKey()) await this.#bearer()
  }

  #usesKey(): boolean {
    return this.#signIn !== undefined && 'clientId' in this.#signIn
  }

  async #signed(address: string, init: RequestInit, headers: Record<string, string>): Promise<Response> {
    const signIn = this.#signIn
    if (!signIn) return this.#send(address, init)
    const authorization =
      'clientId' in signIn ? `Bearer ${await this.#bearer()}` : `Basic ${Buffer.from(`${signIn.user}:${signIn.password}`).toString('base64')}`
    return this.#send(address, { ...init, headers: { ...headers, Authorization: authorization } })
  }

  /** The token, renewed when needed. Requests sent at the same time share one sign-in. */
  async #bearer(): Promise<string> {
    if (this.#token && performance.now() < this.#token.until) return this.#token.value
    this.#asking ??= this.#fetchToken().finally(() => (this.#asking = undefined))
    return this.#asking
  }

  async #fetchToken(): Promise<string> {
    const signIn = this.#signIn
    if (!signIn || !('clientId' in signIn)) throw new KohaError('No API key was given.')
    const asked = performance.now()
    const response = await this.#send('/oauth/token', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams({ grant_type: 'client_credentials', client_id: signIn.clientId, client_secret: signIn.clientSecret }),
    })
    const body = await bodyOf(response)
    if (response.status !== 200) throw fromResponse(response.status, body, 'POST', '/oauth/token')
    if (typeof body !== 'object' || body === null || !('access_token' in body) || typeof body.access_token !== 'string') throw notKoha(this.url)
    const lasts = 'expires_in' in body && Number.isFinite(Number(body.expires_in)) ? Number(body.expires_in) : 3600
    // A minute early, so that a slow request does not arrive after the token has ended.
    this.#token = { value: body.access_token, until: asked + Math.max(lasts - 60, 0) * 1000 }
    return body.access_token
  }

  async #send(address: string, init: RequestInit): Promise<Response> {
    let response: Response
    try {
      // A redirect would send the key to an address nobody checked, and turn a POST into a GET.
      const arriving = await this.#fetch(`${this.url}/api/v1${address}`, { ...init, redirect: 'manual', signal: AbortSignal.timeout(this.#timeout) })
      // Read whole here, so that a connection that breaks halfway is explained too.
      const content = await arriving.arrayBuffer()
      response = new Response(content.byteLength > 0 ? content : null, { status: arriving.status, statusText: arriving.statusText, headers: arriving.headers })
    } catch (error) {
      throw this.#unreachable(error)
    }
    if (response.status >= 300 && response.status < 400) {
      throw new KohaError(
        `${this.url} sends requests on to ${response.headers.get('location') ?? 'another address'}`,
        'Use the address your browser shows once Koha has opened.',
        response.status,
      )
    }
    if (response.ok && response.headers.get('content-type')?.startsWith('text/html')) throw notKoha(this.url)
    return response
  }

  #unreachable(error: unknown): KohaError {
    const cause = error instanceof Error && error.cause instanceof Error ? error.cause : error
    const code = cause instanceof Error && 'code' in cause ? String(cause.code) : ''
    const said = cause instanceof Error ? cause.message || code : String(cause)
    const failed = (reason: string, fix: string) => new KohaError(reason, fix, null, null, { cause: error })
    if (error instanceof Error && error.name === 'TimeoutError') {
      return failed(`Koha did not answer in ${this.#timeout / 1000} seconds.`, 'Ask for fewer rows, or give a longer timeout.')
    }
    if (code === 'ENOTFOUND') return failed(`There is no server named ${new URL(this.url).host}.`, 'Check the address for a typing mistake.')
    if (code === 'ERR_SSL_WRONG_VERSION_NUMBER' || code === 'ERR_SSL_PACKET_LENGTH_TOO_LONG') {
      return failed(`No HTTPS at ${this.url}.`, 'If this Koha has no certificate, start the address with http://')
    }
    if (/CERT|SELF_SIGNED|UNABLE_TO_(?:GET|VERIFY)/.test(code)) {
      return failed(`The HTTPS certificate of ${this.url} cannot be trusted: ${said}.`, 'Correct the certificate, or give Node.js its authority with NODE_EXTRA_CA_CERTS.')
    }
    return failed(`Cannot reach ${this.url}: ${said}`, 'Check the address and the port, and that Koha is running.')
  }
}

/** A list of records in Koha, such as `koha.patrons`. */
export class Collection<Row> {
  readonly #koha: Koha
  readonly #path: string
  readonly #key: string
  constructor(koha: Koha, path: string, key: string) {
    this.#koha = koha
    this.#path = path
    this.#key = key
  }

  get(id: number | string, options: Pick<RequestOptions, 'embed'> = {}): Promise<Row> {
    return this.#koha.get<Row>(`${this.#path}/${encodeURIComponent(id)}`, undefined, options)
  }

  /** The first record that matches, or null: `await koha.patrons.find({ cardnumber: '23529000318858' })`. */
  async find(fields: Filter<Row>, options: Pick<ListOptions, 'q' | 'embed'> = {}): Promise<Row | null> {
    for await (const row of this.list(fields, { ...options, limit: 1 })) return row
    return null
  }

  /**
   * Every record, or those that match every field given: `list()`, `list({ surname: 'Khan' })`, `list({ title: contains('history') })`.
   * `for await` reads them, `await Array.fromAsync(...)` makes a list.
   */
  async *list(fields: Filter<Row> = {}, options: ListOptions = {}): AsyncGenerator<Row, void, undefined> {
    const { limit, embed, orderBy, q } = options
    if (limit !== undefined && limit < 1) return
    // With an embedded record, Koha cannot tell whose library_id is meant and fails: "me." names the main record.
    const own = embed ? 'me.' : ''
    const entries = Object.entries(fields).filter(([, value]) => value !== undefined)
    const query = Object.fromEntries(entries.map(([name, value]) => [name.includes('.') ? name : own + name, condition(value)]))
    const both = [q ?? {}, query].filter((part) => Object.keys(part).length > 0)
    const params: Params = { _per_page: Math.min(limit ?? PAGE_SIZE, PAGE_SIZE), _order_by: orderBy ?? `+${this.#key}` }
    if (both.length > 0) params.q = both.length === 1 ? both[0] : { '-and': both }
    let count = 0
    for await (const row of this.#koha.pages<Row>(this.#path, params, embed ? { embed } : {})) {
      yield row
      if (++count === limit) return
    }
  }
}

/** `patrons`, `/patrons` and `/api/v1/patrons` are the same; another server's address is refused. */
function cleanPath(path: string): string {
  if (path.includes('://') || path.startsWith('//')) throw new KohaError(`Give the path only, not a full address: ${path}`, 'Example: /patrons/12')
  const clean = path.replace(/^\//, '').replace(/^api\/v1\//, '')
  // fetch would resolve these before sending, and the request would reach another endpoint.
  if (/(?:^|\/)(?:\.|%2e){1,2}(?:[/?#]|$)/i.test(clean) || /[\\#]/.test(clean)) throw new KohaError(`This path cannot be used: ${path}`, 'Example: /patrons/12')
  return `/${clean}`
}

function queryOf(params: Params): string {
  const query = new URLSearchParams()
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) query.append(name, typeof value === 'object' ? JSON.stringify(value) : String(value))
  }
  return query.toString()
}

async function json<T>(response: Response): Promise<T> {
  const text = await response.text()
  return (text.trim() ? JSON.parse(text) : null) as T
}

async function bodyOf(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!response.headers.get('content-type')?.startsWith('application/json')) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

const notKoha = (url: string) => new KohaError(`${url} answered, but not as Koha's API.`, 'Use the address of the staff interface or the OPAC.')
