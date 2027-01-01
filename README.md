# koha-api-client for TypeScript and JavaScript

An open source SDK for the REST API of the Koha library system. It signs in for you, reads long lists page by page, knows the fields of every
record, and when Koha refuses a request it says why and what to change.

[![Checks](https://github.com/kohasolutions/koha-api-client-js/actions/workflows/ci.yml/badge.svg)](https://github.com/kohasolutions/koha-api-client-js/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/koha-api-client)](https://www.npmjs.com/package/koha-api-client)
[![Tested on Koha 26.11](https://img.shields.io/badge/tested_on-Koha_26.11-2e7d32)](https://github.com/kohasolutions/koha-api-client-js/blob/main/TESTED.md)
[![MIT licence](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

## Who this is for

Developers who connect Koha to a website, an app or another system. You need Node.js 22 or newer and an API key of your Koha. Nothing is
installed on the Koha server, and the package itself needs no other package.

**Use it on a server, never in a browser or a phone app.** The key can read patrons, and anyone could take it from there.

## Step 1: Install Node.js

Skip this if `node --version` prints 22 or higher. Only this step differs between Windows and Ubuntu.

### On Windows

1. Download the **LTS** installer from [nodejs.org](https://nodejs.org/en/download), open it and accept the defaults.
2. Open a new PowerShell window and check:

   ```powershell
   node --version
   ```

If PowerShell says that running scripts is disabled, type `npm.cmd` in place of `npm`.

### On Ubuntu

The Node.js in Ubuntu 24.04 is too old, so take it from [NodeSource](https://github.com/nodesource/distributions):

```bash
sudo apt install curl
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install nodejs
node --version
```

## Step 2: Install the client and read some books

First [switch the API on in Koha](#before-you-start-switch-the-api-on-in-koha) and make a key. Then, in the folder of your project:

```bash
npm install koha-api-client
```

```js
import { Koha, contains } from 'koha-api-client'

const koha = new Koha(process.env.KOHA_URL, {
  clientId: process.env.KOHA_CLIENT_ID,
  clientSecret: process.env.KOHA_CLIENT_SECRET,
})

for await (const book of koha.biblios.list({ title: contains('perl') }, { limit: 3 })) {
  console.log(book.biblio_id, book.title, book.author)
}
```

### Run it

Save the code as `books.mjs`. Give it the address of your staff interface and the key, then run it.

On Windows, in PowerShell:

```powershell
$env:KOHA_URL = "https://staff.library.example.org"
$env:KOHA_CLIENT_ID = "your client ID"
$env:KOHA_CLIENT_SECRET = "your secret"
node books.mjs
```

On Ubuntu or a Mac:

```bash
export KOHA_URL="https://staff.library.example.org"
export KOHA_CLIENT_ID="your client ID"
export KOHA_CLIENT_SECRET="your secret"
node books.mjs
```

It prints:

```text
5 Perl best practices / Conway, Damian
11 CGI programming with Perl / Guelich, Scott.
13 Programming the Perl DBI / Descartes, Alligator.
```

## Before you start: switch the API on in Koha

A new Koha does not accept API keys. Someone with the right to change system preferences does this once:

1. **Koha administration > System preferences**: search for `RESTOAuth2ClientCredentials` and choose *Enable*.
2. Create a patron only for this purpose, with only the permissions the work needs (**More > Set permissions**):

   | To work with | The patron needs |
   |---|---|
   | libraries, items, biblios | `catalogue` |
   | patrons | `borrowers`: `list_borrowers` to read, `edit_borrowers` to change |
   | checkouts | `circulate`: `circulate_remaining_permissions` |
   | holds | `reserveforothers`: `place_holds` |

3. On that patron's record: **More > Manage API keys > Generate a new client id/key pair**. Copy the secret now: Koha shows it only once.

## Records

`koha.patrons`, `items`, `biblios`, `holds`, `checkouts` and `libraries` each have:

| | |
|---|---|
| `get(id)` | one record; an error when it is not there |
| `find(fields)` | the first record that matches, or `null` |
| `list(fields, options)` | every record that matches, for `for await`; it fetches the next page when you get there |

```js
const patron = await koha.patrons.find({ cardnumber: '23529000318858' })
console.log(patron?.surname)

// Loans that end before 2027, with the patron and the title added by Koha
const options = { q: { due_date: { '<': '2027-01-01T00:00:00Z' } }, embed: 'patron,item.biblio', orderBy: '+due_date', limit: 10 }
for await (const loan of koha.checkouts.list({ library_id: 'CPL' }, options)) {
  console.log(loan.due_date, loan.patron.surname, loan.item.biblio.title)
}
```

A value matches the whole field, `contains()` a part of it. `q` takes any [Koha query](https://api.koha-community.org), for what fields cannot say.

## Every other endpoint

With the paths and parameters of <https://api.koha-community.org>:

```js
import { KohaError } from 'koha-api-client'

const types = await koha.get('/item_types', { _per_page: 50 })

for await (const item of koha.pages('/biblios/262/items')) console.log(item.external_id)

const answer = await koha.request('GET', '/biblios/262', { accept: 'application/marcxml+xml' })
console.log(await answer.text())

try {
  await koha.patrons.get(99999999)
} catch (error) {
  if (!(error instanceof KohaError)) throw error
  console.log(error.status, error.reason, error.fix)
}
```

`put`, `patch` and `delete` work the same way.

## TypeScript

The six collections are typed. For the rest, `Schemas` has every record under the name Koha gives it, made from Koha's own API description:

```ts
import type { Schemas } from 'koha-api-client'

const vendor = await koha.get<Schemas['vendor']>('/acquisitions/vendors/1')
```

These types are a help while writing, not a check of what arrives. Fields are optional, because an older Koha has fewer of them.

## Good to know

- **The token** is fetched at the first request and renewed by itself. Requests sent together share one sign-in.
- **A read is sent again**, twice at most, when Koha is away for a moment (502, 503, 504). Nothing that writes is ever sent again.
- **A redirect is refused**, not followed, so the key goes only to the address you gave.
- **A user name and password** work too: `new Koha(url, { user, password })`, when `RESTBasicAuth` is on. Without a sign-in, the public
  endpoints (`/public/...`) can be read at the address of the OPAC.
- **Time limit:** 60 seconds for an answer; `new Koha(url, key, { timeout: 120_000 })` waits longer.

## When Koha refuses

| `error.reason` | What to do |
|---|---|
| `Koha does not accept API keys yet.` | Switch on `RESTOAuth2ClientCredentials` |
| `Koha does not know this client ID and secret.` | Copy both again, or make a new key |
| `The key works, but its patron may not do this` | Give the patron the permission that `error.fix` names |
| `Koha's public API is switched off.` | Switch on `RESTPublicAPI` |
| `... sends requests on to ...` | Use the address the browser shows |
| `The HTTPS certificate ... cannot be trusted` | Correct the certificate |

## Compatibility

Run against a real Koha before each release: [TESTED.md](TESTED.md) has the version and every check. Older Koha versions have fewer endpoints.

## Contributing

Issues and pull requests are welcome; see [CONTRIBUTING.md](https://github.com/kohasolutions/.github/blob/main/CONTRIBUTING.md). `npm test` runs the
unit tests, and `npm run test:live` the checks on a real Koha (koha-testing-docker).

## Related

- [Show Koha data in your own website or app](https://github.com/kohasolutions/koha-api-spec/blob/main/WHAT-YOU-CAN-SHOW.md): what you can show, with ready examples
- [Python, TypeScript and PHP side by side](https://github.com/kohasolutions/koha-api-spec/blob/main/COMPARE.md): the same example in each
- [koha-api-client](https://github.com/kohasolutions/koha-api-client): this SDK for Python, with a command line tool
- [koha-api-client-php](https://github.com/kohasolutions/koha-api-client-php): this SDK for PHP
- [koha-health-check](https://github.com/kohasolutions/koha-health-check): find out why a Koha server is broken
- [koha-sql-reports](https://github.com/kohasolutions/koha-sql-reports): SQL reports that work on current Koha
- Knowledge base: [Koha articles](https://kohasolutions.com/knowledge-base)

<!-- about:start -->
## About Koha Solutions

**Koha Solutions** helps libraries run Koha well: Koha hosting, migration and support for libraries worldwide.
Our mission: empowering libraries with smart digital solutions.

We work with college, university, school and public libraries, entirely online. What we do:

- **Koha Cloud** ([myopac.com](https://myopac.com)): Koha's library workflows as a fully managed service. We set it
  up, host it, back it up and upgrade it, so the library can look after its readers instead of a server.
- **Koha Certificate** ([kohasolutions.com/koha-certificate](https://kohasolutions.com/koha-certificate)): Koha
  training on a running library system, with assignments scored from the work trainees actually do.
- **Custom websites** for libraries and institutions, built by the same team
  ([kohasolutions.com/custom-website](https://kohasolutions.com/custom-website)).
- **Services** for libraries that run their own Koha: installation, migration from other systems, support,
  customisation, RFID and multilingual catalogues ([kohasolutions.com/koha-services](https://kohasolutions.com/koha-services)).

The tools in this organisation are free and open source, built from the problems we solve for libraries every day.
Practical answers to everyday Koha questions are in our [knowledge base](https://kohasolutions.com/knowledge-base).

**Talk to us:** [kohasolutions.com/contact](https://kohasolutions.com/contact) ·
[LinkedIn](https://www.linkedin.com/company/kohasolutions) · [YouTube](https://www.youtube.com/@kohasolutions) ·
[GitHub](https://github.com/kohasolutions)
<!-- about:end -->

## Licence

MIT. Not affiliated with or endorsed by the Koha Community; Koha is free software at <https://koha-community.org>.
