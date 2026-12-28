// The cases that every Koha Solutions client passes, whatever its language: tests/spec/cases.json, from koha-api-spec.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { test } from 'node:test'
import { isDeepStrictEqual } from 'node:util'
import { contains, Koha, KohaError, type SignIn } from '../src/index.ts'

type Answer = { status: number; headers?: Record<string, string>; body?: unknown; text?: string; rows?: [number, number] }
type Expect = { method: string; path: string; query?: Record<string, unknown>; headers?: Record<string, string>; withoutHeaders?: string[]; body?: unknown }
type Do = {
  call: string; path?: string; params?: Record<string, string>; body?: unknown
  on?: 'patrons'; id?: string; filters?: Record<string, unknown>; q?: Record<string, unknown>; limit?: number; orderBy?: string; embed?: string
}
type Case = {
  name: string; do: Do; signIn?: 'basic' | 'none'; signIns?: number; token?: Answer; server: { expect: Expect; answer: Answer }[]
  gives?: unknown; fails?: { reason: string; fix?: string; status?: number | null }
}
const { cases }: { cases: Case[] } = JSON.parse(readFileSync(new URL('spec/cases.json', import.meta.url), 'utf8'))
const SIGN_IN: Record<string, SignIn | undefined> = { key: { clientId: 'id', clientSecret: 's3cret' }, basic: { user: 'user', password: 'päss' } }

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const patrons = ([from, to]: [number, number]) => Array.from({ length: to - from + 1 }, (_, i) => ({ patron_id: from + i }))
const given = (value: unknown) => (isObject(value) && Array.isArray(value.rows) ? patrons(value.rows as [number, number]) : value)

/** Answers the listed requests in their order and notes every difference. */
async function script(c: Case) {
  const wrong: string[] = []
  const seen = { signIns: 0, next: 0 }
  const same = (what: string, got: unknown, want: unknown) => {
    if (!isDeepStrictEqual(got, want)) wrong.push(`${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`)
  }
  function answer(method: string, target: string, headers: Record<string, unknown>, body: string): Answer {
    const [path = '', query = ''] = target.replace(/^\/api\/v1/, '').split('?')
    if (path === '/oauth/token') {
      seen.signIns++
      same('the sign-in', Object.fromEntries(new URLSearchParams(body)), { grant_type: 'client_credentials', client_id: 'id', client_secret: 's3cret' })
      return c.token ?? { status: 200, body: { access_token: `token${seen.signIns}` } }
    }
    const step = c.server[seen.next++]
    if (!step) {
      wrong.push(`one request too many: ${method} ${target}`)
      return { status: 500 }
    }
    const want = step.expect
    same('the request', [method, path], [want.method, want.path])
    if (want.query) {
      const got: Record<string, unknown> = Object.fromEntries(new URLSearchParams(query))
      for (const [name, value] of Object.entries(want.query)) if (isObject(value) && typeof got[name] === 'string') got[name] = { json: JSON.parse(got[name]) }
      same('the query', got, want.query)
    }
    for (const [name, value] of Object.entries(want.headers ?? {})) same(name, headers[name.toLowerCase()], value)
    for (const name of want.withoutHeaders ?? []) same(name, headers[name.toLowerCase()], undefined)
    if ('body' in want) same('the body', JSON.parse(body), want.body)
    return step.answer
  }
  const server = createServer((request, response) => {
    const parts: Buffer[] = []
    request.on('data', (part: Buffer) => parts.push(part))
    request.on('end', () => {
      const a = answer(request.method ?? '', request.url ?? '', request.headers, Buffer.concat(parts).toString())
      const content = a.rows ? patrons(a.rows) : a.body
      response.writeHead(a.status, { 'Content-Type': 'application/json;charset=UTF-8', ...a.headers })
      response.end(a.text ?? (content === undefined || content === null ? '' : JSON.stringify(content)))
    })
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, wrong, seen, close: () => (server.closeAllConnections(), server.close()) }
}

async function perform(koha: Koha, d: Do): Promise<unknown> {
  if (d.on) {
    const collection = koha[d.on]
    const embed = d.embed ? { embed: d.embed } : {}
    if (d.call === 'get') return collection.get(d.id ?? '', embed)
    const fields = Object.fromEntries(Object.entries(d.filters ?? {}).map(([k, v]) => [k, isObject(v) ? contains(String(v.contains)) : v]))
    const options = { ...embed, ...(d.q && { q: d.q }), ...(d.limit !== undefined && { limit: d.limit }), ...(d.orderBy && { orderBy: d.orderBy }) }
    if (d.call === 'find') return collection.find(fields, options)
    const rows = []
    for await (const row of collection.list(fields, options)) rows.push(row)
    return rows
  }
  const path = d.path ?? ''
  if (d.call === 'get') return koha.get(path, d.params)
  if (d.call === 'post') return koha.post(path, d.body)
  if (d.call === 'put') return koha.put(path, d.body)
  assert.equal(d.call, 'delete')
  return koha.delete(path)
}

for (const c of cases) {
  test(`shared: ${c.name}`, async () => {
    const server = await script(c)
    try {
      const koha = new Koha(server.url, SIGN_IN[c.signIn ?? 'key'], { sleep: async () => {} })
      const { fails } = c
      if (fails) {
        await assert.rejects(perform(koha, c.do), (error) => {
          assert(error instanceof KohaError)
          assert(error.reason.includes(fails.reason), error.reason)
          assert(error.fix.includes(fails.fix ?? ''), error.fix)
          if ('status' in fails) assert.equal(error.status, fails.status)
          return true
        })
      } else assert.deepEqual(await perform(koha, c.do), given(c.gives))
      assert.deepEqual(server.wrong, [])
      assert.equal(server.seen.next, c.server.length, 'not every request was sent')
      assert.equal(server.seen.signIns, c.signIns ?? 1)
    } finally {
      server.close()
    }
  })
}
