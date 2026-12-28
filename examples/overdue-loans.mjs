// Overdue loans with the patron and the title, as CSV:  node examples/overdue-loans.mjs > overdue.csv
import { Koha } from 'koha-api-client'

const { KOHA_URL, KOHA_CLIENT_ID, KOHA_CLIENT_SECRET } = process.env
const koha = new Koha(KOHA_URL, { clientId: KOHA_CLIENT_ID, clientSecret: KOHA_CLIENT_SECRET })
const cell = (value) => {
  const text = String(value ?? '')
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text // a spreadsheet must not run it as a formula
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe
}

console.log('due,cardnumber,surname,barcode,title')
const overdue = { q: { due_date: { '<': new Date().toISOString() } }, orderBy: '+due_date', embed: 'patron,item.biblio' }
for await (const { due_date, patron, item } of koha.checkouts.list({}, overdue)) {
  console.log([due_date.slice(0, 10), patron.cardnumber, patron.surname, item.external_id, item.biblio.title].map(cell).join())
}
