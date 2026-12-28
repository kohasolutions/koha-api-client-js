// Corrects email addresses from a file of lines "cardnumber,email". It only says what it would do, until you add --write:
//   node examples/update-emails.mjs emails.csv [--write]
import { readFileSync } from 'node:fs'
import { Koha, KohaError } from 'koha-api-client'

const { KOHA_URL, KOHA_CLIENT_ID, KOHA_CLIENT_SECRET } = process.env
const koha = new Koha(KOHA_URL, { clientId: KOHA_CLIENT_ID, clientSecret: KOHA_CLIENT_SECRET })
const [file, write] = process.argv.slice(2)
for (const line of readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean)) {
  const [cardnumber, email] = line.split(',')
  const patron = await koha.patrons.find({ cardnumber })
  if (!patron) console.log(`${cardnumber}: no such patron`)
  else if (patron.email === email) console.log(`${cardnumber}: right already`)
  else if (write !== '--write') console.log(`${cardnumber}: would change ${patron.email ?? 'nothing'} to ${email}`)
  else {
    try {
      // Koha wants these three with every change to a patron. The fields left out keep their value.
      const { surname, library_id, category_id } = patron
      await koha.put(`/patrons/${patron.patron_id}`, { surname, library_id, category_id, email })
      console.log(`${cardnumber}: changed`)
    } catch (error) {
      if (!(error instanceof KohaError)) throw error
      console.log(`${cardnumber}: ${error.message}`)
    }
  }
}
