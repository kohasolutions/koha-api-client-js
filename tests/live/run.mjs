#!/usr/bin/env node
// Runs the packed package against a real Koha and writes TESTED.md and test-run.txt.
//   npm run test:live      needs the koha-testing-docker containers; KOHA_CONTAINER, KOHA_INSTANCE, KOHA_STAFF, KOHA_OPAC choose another
// It creates its own patrons, key, record and items, marked KAJ, and removes them. It also runs the examples and the README.
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'

const ROOT = new URL('../../', import.meta.url).pathname
const { KOHA_CONTAINER = 'koha-koha-1', KOHA_INSTANCE = 'kohadev', KOHA_STAFF = 'http://localhost:8081', KOHA_OPAC = 'http://localhost:8080' } = process.env
const M = 'KAJ'
// Koha's own diary and queue: they grow with every request, whoever sends it.
const GROWS = new Set(['action_logs', 'background_jobs', 'sessions', 'oauth_access_tokens', 'statistics', 'zebraqueue', 'message_queue'])

const lines = []
const results = []
const log = (text = '') => (console.log(text), lines.push(text))
function check(name, good, detail) {
  results.push({ name, good })
  log(`${good ? 'PASS' : 'FAIL'}  ${name}${good ? '' : `\n      ${JSON.stringify(detail) ?? detail}`}`)
}
const refusal = (promise) => promise.then((value) => ({ reason: `no error: ${JSON.stringify(value)}`, fix: '' }), (error) => error)
async function all(rows) {
  const out = []
  for await (const row of rows) out.push(row)
  return out
}

/** One Koha process that stays open. If this test is stopped, it puts Koha back by itself. */
function openServer() {
  const script = readFileSync(join(ROOT, 'tests/live/server.pl'))
  const at = `/tmp/${M.toLowerCase()}-server.pl`
  execFileSync('docker', ['exec', '-i', KOHA_CONTAINER, 'sh', '-c', `rm -f ${at}; cat > ${at}`], { input: script })
  const child = spawn('docker', ['exec', '-i', KOHA_CONTAINER, 'koha-shell', KOHA_INSTANCE, '-c', `cd /kohadevbox/koha && exec perl -I. -Ilib ${at} ${M}`], {
    stdio: ['pipe', 'pipe', 'inherit'],
    detached: true, // Ctrl-C stops the test, not the clean-up
  })
  const answers = createInterface({ input: child.stdout })[Symbol.asyncIterator]()
  const ask = async (...command) => {
    child.stdin.write(`${JSON.stringify(command)}\n`)
    for (;;) {
      const { value, done } = await answers.next()
      if (done) throw new Error(`${command[0]}: the Koha process ended`)
      if (!value.startsWith('{')) continue
      const answer = JSON.parse(value)
      if ('error' in answer) throw new Error(`${command[0]}: ${answer.error}`)
      return answer.ok
    }
  }
  return { ask, close: () => child.stdin.end() }
}

async function scenarios({ Koha, KohaError, contains }, ask, state, folder) {
  const { patrons, items, biblio_id: biblio } = state
  const key = (k) => ({ clientId: k.client_id, clientSecret: k.client_secret })
  const koha = new Koha(`${KOHA_STAFF}/cgi-bin/koha/mainpage.pl`, key(state.keys.staff))
  const noperm = new Koha(KOHA_STAFF, key(state.keys.noperm))

  await koha.signIn()
  check('sign-in: a good key', true)
  let error = await refusal(new Koha(KOHA_STAFF, { ...key(state.keys.staff), clientSecret: 'wrong' }).signIn())
  check('sign-in: a wrong secret is explained', error instanceof KohaError && error.reason.includes('does not know this client'), error)
  error = await refusal(new Koha(KOHA_STAFF, { clientId: 'nobody', clientSecret: 'wrong' }).signIn())
  check('sign-in: an unknown client ID is explained', error.reason.includes('does not know this client'), error)
  error = await refusal(noperm.patrons.find({}))
  check('a missing permission is named', error.fix.includes('borrowers (list_borrowers)'), error)

  const kinds = ['patrons', 'items', 'biblios', 'holds', 'checkouts', 'libraries']
  await Promise.all(kinds.map((kind) => koha[kind].find({})))
  check('find: all six kinds of record, asked together', true)
  let rows = await all(koha.patrons.list({ surname: contains('khan'), library_id: `${M}1` }))
  check('list: contains', rows.map((p) => p.patron_id).sort().join() === [patrons.reader, patrons.reader2].sort().join(), rows)
  check('list: a value matches the whole field only', (await all(koha.patrons.list({ surname: 'khan', library_id: `${M}1` }))).length === 0)
  check('list: % is a plain character', (await all(koha.patrons.list({ surname: contains(`${M}%K`) }))).length === 0)
  const [ids, counts] = [(await all(koha.patrons.list())).map((p) => p.patron_id), await ask('counts')]
  check(`list: every one of the ${ids.length} patrons, each once`, new Set(ids).size === ids.length && ids.length > 200, ids.length)
  check('list: as many as Koha has (another test may be running: at most 4 more or fewer)', Math.abs(counts.borrowers - ids.length) <= 4, counts.borrowers)
  // Two lists whose number Koha does not tell.
  const books = (await all(koha.biblios.list({}, { limit: 250 }))).map((b) => b.biblio_id)
  check('list: 250 records, more than one page, each once', books.length === 250 && new Set(books).size === 250, books.length)
  const headings = (await all(koha.pages('/authorities', { _order_by: '+authority_id' }))).map((a) => a.authority_id)
  check(
    `pages: all ${headings.length} authorities, each once`,
    counts.auth_header > 100 && new Set(headings).size === headings.length && Math.abs(counts.auth_header - headings.length) <= 2,
    [counts.auth_header, headings.length],
  )
  check('get: a record', (await koha.patrons.get(patrons.reader)).cardnumber === `${M}CARD3`)
  error = await refusal(koha.patrons.get(99999999))
  check('get: a missing patron', error.status === 404 && error.reason.includes('Patron not found'), error)
  check('find: nothing', (await koha.patrons.find({ cardnumber: `${M}NOBODY` })) === null)
  rows = await all(koha.items.list({ biblio_id: biblio }))
  check('list: the copies of a record', rows.map((i) => i.external_id).join() === `${M}ITEM1,${M}ITEM2,${M}ITEM3`, rows)
  check('pages: any other list', (await all(koha.pages(`/biblios/${biblio}/items`))).length === 3)
  for (const [accept, sign] of [['application/marcxml+xml', '<subfield'], ['application/marc-in-json', '"subfields"'], ['application/marc', '\x1f'], ['text/plain', '245']]) {
    const text = await (await koha.request('GET', `/biblios/${biblio}`, { accept })).text()
    check(`request: a record as ${accept}`, text.includes(`${M} test book`) && text.includes(sign), text.slice(0, 200))
  }

  const hold = await koha.post('/holds', { patron_id: patrons.reader, biblio_id: biblio, pickup_library_id: `${M}1` })
  check('post: a hold is placed', (await koha.holds.find({ patron_id: patrons.reader }))?.hold_id === hold.hold_id, hold)
  check('delete: an empty answer', (await koha.delete(`/holds/${hold.hold_id}`)) === null)
  check('delete: the hold is gone', (await koha.holds.find({ patron_id: patrons.reader })) === null)
  error = await refusal(koha.post('/holds', { patron_id: 1 }))
  check('post: a missing field is named', error.reason.includes('pickup_library_id: Missing property'), error)
  error = await refusal(koha.get('/nosuch'))
  check('get: a path Koha does not have', error.reason.includes('has no GET /nosuch'), error)

  await koha.post('/checkouts', { patron_id: patrons.reader, item_id: items[0] })
  rows = await all(koha.checkouts.list({ library_id: `${M}1` }, { embed: 'patron,item.biblio' }))
  check('list: embedded records, and a filter on a field they have too', rows.length === 1 && rows[0].item.biblio.title === `${M} test book`, rows)

  const { surname, library_id, category_id } = await koha.patrons.get(patrons.reader2)
  const name = 'اردو ادب, é & %'
  await koha.put(`/patrons/${patrons.reader2}`, { surname, library_id, category_id, address: name })
  check('put: letters of any script come back unchanged', (await koha.patrons.get(patrons.reader2)).address === name)
  check('find: by such letters', (await koha.patrons.find({ address: contains('ادب, é & %') }))?.patron_id === patrons.reader2)

  // The examples, in an empty project that has only the packed package.
  const { client_id: KOHA_CLIENT_ID, client_secret: KOHA_CLIENT_SECRET } = state.keys.staff
  const env = { ...process.env, KOHA_URL: KOHA_STAFF, KOHA_CLIENT_ID, KOHA_CLIENT_SECRET }
  const node = (file, ...args) => {
    const done = spawnSync(process.execPath, [file, ...args], { cwd: folder, env, encoding: 'utf8', timeout: 60_000 })
    return done.stdout + done.stderr
  }
  for (const file of readdirSync(join(ROOT, 'examples'))) writeFileSync(join(folder, file), readFileSync(join(ROOT, 'examples', file)))
  writeFileSync(join(folder, 'emails.csv'), `${M}CARD3,new@example.org\n${M}NOBODY,x@example.org\n`)
  const before = await koha.patrons.get(patrons.reader)
  const dry = node('update-emails.mjs', 'emails.csv')
  check('examples/update-emails.mjs: says what it would do', dry.includes('would change nothing to new@example.org') && dry.includes('no such patron'), dry)
  check('examples/update-emails.mjs: and does not', (await koha.patrons.get(patrons.reader)).email === null)
  const wrote = node('update-emails.mjs', 'emails.csv', '--write')
  const after = await koha.patrons.get(patrons.reader)
  const changed = Object.keys(after).filter((field) => JSON.stringify(after[field]) !== JSON.stringify(before[field]) && field !== 'updated_on')
  check('examples/update-emails.mjs --write: changes the address and nothing else', changed.join() === 'email' && after.email === 'new@example.org', [wrote, changed])
  const overdue = node('overdue-loans.mjs')
  check('examples/overdue-loans.mjs', overdue.startsWith('due,cardnumber') && !overdue.includes('Error'), overdue.slice(0, 300))

  // The README, as a reader would run it: its js blocks one after the other.
  const readme = readFileSync(join(ROOT, 'README.md'), 'utf8')
  const blocks = [...readme.matchAll(/```js\n([^]*?)```/g)].map((m) => m[1])
  writeFileSync(join(folder, 'readme.mjs'), blocks.join('\n'))
  const shown = /```text\n([^]*?)```/.exec(readme)[1]
  const got = node('readme.mjs')
  check('README: the quick start prints what is shown', got.startsWith(shown), got.slice(0, 400))
  check(`README: all ${blocks.length} blocks run`, blocks.length === 3 && got.includes('Bennett') && got.includes('<record') && !/^\S*Error|^file:/m.test(got), got.slice(-600))
  check('README: the refusal is explained', /^404 Patron not found/m.test(got), got.slice(-300))

  // The settings, one at a time.
  const basic = (password) => new Koha(KOHA_STAFF, { user: `${M.toLowerCase()}user1`, password })
  await basic('Kac-test-Pass1').libraries.find({})
  check('a user name and password', true)
  error = await refusal(basic('no').libraries.find({}))
  check('a wrong password', error.reason.includes('invalid password'), error)
  const open = new Koha(KOHA_OPAC)
  check('the public API without a sign-in', Array.isArray(await open.get('/public/libraries', { _per_page: 1 })))
  if (process.argv.includes('--no-settings')) return
  const attempts = [
    ['RESTBasicAuth', () => basic('Kac-test-Pass1').get('/libraries')],
    ['RESTPublicAnonymousRequests', () => open.get('/public/libraries')],
    ['RESTPublicAPI', () => open.get('/public/libraries')],
    ['RESTOAuth2ClientCredentials', () => new Koha(KOHA_STAFF, key(state.keys.staff)).signIn()],
  ]
  for (const [setting, attempt] of attempts) {
    await ask('pref', setting, '0')
    error = await refusal(attempt())
    await ask('pref', setting, '1')
    check(`${setting} off: the error names it`, error.fix.includes(setting), error)
  }
}

const folder = mkdtempSync(join(tmpdir(), 'koha-api-client-'))
const server = openServer()
try {
  const [{ filename, version }] = JSON.parse(execFileSync('npm', ['pack', '--json', '--pack-destination', folder], { cwd: ROOT, encoding: 'utf8' }))
  writeFileSync(join(folder, 'package.json'), '{"type":"module","private":true}')
  execFileSync('npm', ['install', '--silent', '--no-audit', '--no-fund', join(folder, filename)], { cwd: folder })
  const before = await server.ask('counts')
  const state = await server.ask('setup')
  const koha = await server.ask('version')
  const sha = createHash('sha256')
  for (const file of readdirSync(join(ROOT, 'src')).sort()) sha.update(readFileSync(join(ROOT, 'src', file)))
  log(`koha-api-client ${version} (npm), Koha ${koha}, source sha256 ${sha.digest('hex')}\n`)
  try {
    await scenarios(await import(pathToFileURL(join(folder, 'node_modules/koha-api-client/dist/index.js')).href), server.ask, state, folder)
  } finally {
    await server.ask('teardown')
  }
  const after = await server.ask('counts')
  const changed = Object.keys(before).filter((table) => !GROWS.has(table) && before[table] !== after[table])
  check('Koha is left as it was found: every table has the same number of rows', changed.length === 0, changed)
  const failed = results.filter((r) => !r.good).length
  log(`\n${results.length - failed} passed, ${failed} failed`)
  writeFileSync(join(ROOT, 'test-run.txt'), `${lines.join('\n')}\n`)
  if (failed) {
    console.error('TESTED.md is unchanged.')
    process.exitCode = 1
  } else {
    writeFileSync(join(ROOT, 'TESTED.md'), `# Tested

<!-- Written by \`npm run test:live\`. Do not edit by hand. -->

The package was built, packed, installed in an empty project and run against a real Koha. The test made its own patrons, keys, record and
items, and removed them.

| | |
|---|---|
| koha-api-client (npm) | ${version} |
| Koha | **${koha}** (koha-testing-docker) |
| Node.js | ${process.versions.node} on ${process.platform} |
| Run at | ${new Date().toISOString().replace(/\.\d+Z/, 'Z')} |
| Result | **${results.length} passed, 0 failed** |

${results.map((r) => `- ${r.name}`).join('\n')}

The unit tests also run on Node.js 22, 24 and 26, and on Windows and macOS, at every change.
`)
  }
} finally {
  server.close()
  rmSync(folder, { recursive: true, force: true })
}
