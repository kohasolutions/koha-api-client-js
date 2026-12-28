const PREFS = 'Koha administration > System preferences'

/** A request Koha refused or could not answer. `message` has the reason, and the fix when there is one. */
export class KohaError extends Error {
  override readonly name = 'KohaError'
  /** Why, in one sentence. */
  readonly reason: string
  /** What to change, or an empty text. */
  readonly fix: string
  /** The HTTP status, or null when there was no answer. */
  readonly status: number | null
  /** What Koha sent, when it was JSON. */
  readonly body: unknown
  constructor(reason: string, fix = '', status: number | null = null, body: unknown = null, options?: ErrorOptions) {
    super(fix ? `${reason}\n${fix}` : reason, options)
    this.reason = reason
    this.fix = fix
    this.status = status
    this.body = body
  }
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const words = (value: unknown): string => (typeof value === 'string' ? value : '')

/** The words Koha used, from any of the shapes it answers with. */
export function kohaText(body: unknown): string {
  if (isObject(body) && typeof body.error === 'string') return body.error
  const list = isObject(body) ? body.errors : body
  if (!Array.isArray(list)) return ''
  return list
    .map((entry: unknown) => {
      if (!isObject(entry)) return String(entry)
      const where = words(entry.path).split('/').at(-1)
      return where ? `${where}: ${words(entry.message)}` : words(entry.message)
    })
    .join('; ')
}

/** `[{"borrowers":"list_borrowers"}]` as `borrowers (list_borrowers)`. Koha sends a list, an object or null. */
export function permissionNames(body: unknown): string {
  const needed = isObject(body) ? body.required_permissions : null
  return (Array.isArray(needed) ? needed : [needed])
    .filter(isObject)
    .flatMap((entry) => Object.entries(entry))
    .map(([module, sub]) => {
      const detail = String(sub) === '1' ? '' : typeof sub === 'string' ? sub : Array.isArray(sub) ? sub.join(' or ') : JSON.stringify(sub)
      return detail ? `${module} (${detail})` : module
    })
    .join(' or ')
}

/** The error for a refused request. Every text matched here was captured from a live Koha. */
export function fromResponse(status: number, body: unknown, method: string, path: string): KohaError {
  const text = kohaText(body).replace(/\.+$/, '')
  const where = `${method} ${path}`
  const said = text ? `: ${text}` : ''
  const [reason, fix] = explain(status, body, text, where, said, path)
  return new KohaError(reason, fix, status, body)
}

function explain(status: number, body: unknown, text: string, where: string, said: string, path: string): [reason: string, fix: string] {
  switch (text) {
    case 'Unimplemented grant type':
      return ['Koha does not accept API keys yet.', `Switch on RESTOAuth2ClientCredentials in ${PREFS}.`]
    case 'unauthorized_client': // an unknown or revoked ID
    case 'access_denied': // a wrong secret
      return [
        'Koha does not know this client ID and secret.',
        'Check both for a missing character. The secret is shown only once, so if it is lost, make a new key: ' +
          'patron record > More > Manage API keys. A revoked key gives the same answer.',
      ]
    case 'Basic authentication disabled':
      return ['Koha does not accept a user name and password here.', `Switch on RESTBasicAuth in ${PREFS}, or use an API key instead (safer).`]
    case 'Invalid password':
    case 'Password has expired':
    case 'Account has been locked':
      return [`Koha refused the user name and password: ${text.toLowerCase()}.`, '']
    case 'Configuration prevents the usage of this endpoint by unprivileged users':
      return ["Koha's public API is switched off.", `Switch on RESTPublicAPI in ${PREFS}.`]
  }
  if (status === 401 && path.startsWith('/public')) {
    return ["Koha's public API wants a sign-in for this.", `For requests without a sign-in, switch on RESTPublicAnonymousRequests in ${PREFS}.`]
  }
  if (status === 401) return ['Koha did not accept the sign-in.', 'Give a client ID and secret of this Koha.']
  if (status === 403 && permissionNames(body)) {
    return [
      `The key works, but its patron may not do this (${where}).`,
      `The patron who owns the API key needs the permission: ${permissionNames(body)}. Set it on the patron record > More > Set permissions.`,
    ]
  }
  if (status === 404 && !text) return [`This Koha has no ${where}.`, 'Check the path, and that your Koha version has it: https://api.koha-community.org']
  if (status === 404) return [`${text} (${path}).`, '']
  if (status === 406) return [`Koha cannot answer ${where} in the format asked for.`, text ? `It offers: ${text.replaceAll('; ', ', ')}.` : '']
  if (status === 503) return [`Koha is not available right now${said}.`, 'It may be in maintenance or restarting. Try again in a few minutes.']
  if (status >= 500) {
    return [`Koha failed while answering ${where} (${status})${said}.`, "The reason is in the server's log: /var/log/koha/<instance>/plack-api-error.log"]
  }
  return [`Koha refused ${where} (${status})${said}`, '']
}
