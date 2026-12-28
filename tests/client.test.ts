// What only this client has to prove: time, simultaneous requests, connections, secrets, and the types.
import assert from 'node:assert/strict'
import { createServer } from 'node:net'
import type { AddressInfo } from 'node:net'
import { test } from 'node:test'
import { inspect } from 'node:util'
import { cleanUrl, contains, Koha, KohaError, type Schemas } from '../src/index.ts'

const KEY = { clientId: 'id', clientSecret: 's3cret' }
const answer = (body: unknown, init?: ResponseInit) => new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json' }, ...init })

function counted(expires_in?: number, wait = 0) {
  const seen = { tokens: 0, requests: 0 }
  const fake: typeof fetch = async (url) => {
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait))
    if (String(url).endsWith('/oauth/token')) return answer({ access_token: `t${++seen.tokens}`, expires_in })
    seen.requests++
    return answer([])
  }
  return { seen, fake }
}

test('a token is renewed a minute before it ends', async (t) => {
  let now = 1000
  t.mock.method(performance, 'now', () => now)
  const { seen, fake } = counted(3600)
  const koha = new Koha('https://k.example.org', KEY, { fetch: fake })
  await koha.get('/libraries')
  now += 3_500_000
  await koha.get('/libraries')
  assert.equal(seen.tokens, 1)
  now += 45_000
  await koha.get('/libraries')
  assert.equal(seen.tokens, 2)
})

test('requests sent together share one sign-in', async () => {
  const { seen, fake } = counted(3600, 5)
  const koha = new Koha('https://k.example.org', KEY, { fetch: fake })
  await Promise.all(Array.from({ length: 10 }, () => koha.get('/libraries')))
  assert.deepEqual(seen, { tokens: 1, requests: 10 })
})

test('a refused sign-in can be tried again', async () => {
  let refuse = true
  const koha = new Koha('https://k.example.org', KEY, {
    fetch: async () => (refuse ? answer({ error: 'access_denied' }, { status: 403, headers: { 'Content-Type': 'application/json' } }) : answer({ access_token: 't' })),
  })
  await assert.rejects(koha.signIn(), /does not know this client/)
  refuse = false
  await koha.signIn()
})

test('the secret is never shown', () => {
  const koha = new Koha('https://k.example.org', KEY)
  assert(!`${inspect(koha, { depth: 9, showHidden: true })}${JSON.stringify(koha)}`.includes('s3cret'))
})

test('nobody listening, and a server that says nothing', async () => {
  const silent = createServer(() => {})
  await new Promise<void>((resolve) => silent.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${(silent.address() as AddressInfo).port}`
  const sockets: import('node:net').Socket[] = []
  silent.on('connection', (socket) => sockets.push(socket))
  await assert.rejects(new Koha(url, undefined, { timeout: 200 }).get('/x'), /did not answer in 0\.2 seconds/)
  for (const socket of sockets) socket.destroy()
  await new Promise((resolve) => silent.close(resolve))
  await assert.rejects(new Koha(url).get('/x'), (error) => error instanceof KohaError && /Cannot reach .*ECONNREFUSED/.test(error.reason) && error.status === null)
})

test('an answer that stops halfway is explained', async () => {
  const half = createServer((socket) => {
    socket.on('error', () => {})
    socket.write('HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: 100\r\n\r\n[{')
    setTimeout(() => socket.destroy(), 300)
  })
  await new Promise<void>((resolve) => half.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${(half.address() as AddressInfo).port}`
  await assert.rejects(new Koha(url, undefined, { timeout: 100 }).get('/x'), /did not answer in 0\.1 seconds/)
  await assert.rejects(new Koha(url).get('/x'), /Cannot reach/)
  await new Promise((resolve) => half.close(resolve))
})

test('what Node.js says about names and certificates is explained', async () => {
  const failing = (code: string) =>
    new Koha('https://k.example.org', undefined, { fetch: async () => { throw new TypeError('fetch failed', { cause: Object.assign(new Error(code), { code }) }) } }).get('/x')
  await assert.rejects(failing('ENOTFOUND'), /no server named k\.example\.org/)
  await assert.rejects(failing('DEPTH_ZERO_SELF_SIGNED_CERT'), /certificate .* cannot be trusted/)
  await assert.rejects(failing('CERT_HAS_EXPIRED'), /certificate .* cannot be trusted/)
  await assert.rejects(failing('ERR_SSL_WRONG_VERSION_NUMBER'), /No HTTPS/)
})

test('a path that fetch would change is refused', async () => {
  const { seen, fake } = counted()
  const koha = new Koha('https://k.example.org', KEY, { fetch: fake })
  for (const path of ['/patrons/../items', '/patrons/%2e%2E/items', '/patrons/..', '/a\\b', '/a#b']) await assert.rejects(koha.get(path), /cannot be used/)
  await assert.rejects(koha.patrons.get('..'), /cannot be used/)
  assert.equal(seen.requests, 0)
})

test('the address may be pasted from the browser', () => {
  assert.equal(cleanUrl('staff.example.org'), 'https://staff.example.org')
  assert.equal(cleanUrl(' http://localhost:8081/cgi-bin/koha/mainpage.pl?x=1 '), 'http://localhost:8081')
  assert.equal(cleanUrl('https://example.org/library/api/v1/patrons'), 'https://example.org/library')
  assert.throws(() => cleanUrl('ftp://example.org'), KohaError)
  assert.throws(() => cleanUrl('https://user:pw@example.org'), /out of the address/)
})

test('types: records have the fields of Koha', async () => {
  const koha = new Koha('https://k.example.org', undefined, { fetch: async () => answer([{ patron_id: 1, surname: 'Khan' }]) })
  for await (const patron of koha.patrons.list({ surname: contains('Kh'), 'library.name': 'x' })) {
    const surname: string | null | undefined = patron.surname
    assert.equal(surname, 'Khan')
    // @ts-expect-error Koha has no such field
    void patron.sirname
  }
  // @ts-expect-error a surname is not a number
  void koha.patrons.find({ surname: 5 })
  const vendor: Partial<Schemas['vendor']> = { name: 'Books Ltd' }
  assert(vendor)
})
