#!/usr/bin/env node
// Writes src/schemas.ts: the shape of every record in Koha's REST API, from tests/spec/schemas.json (koha-api-spec).
//   node tools/make-types.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const { koha: version, records: definitions } = JSON.parse(readFileSync(new URL('../tests/spec/schemas.json', import.meta.url), 'utf8'))
const key = (name) => (/^[A-Za-z_]\w*$/.test(name) ? name : JSON.stringify(name))

function type(schema, indent) {
  if (!schema) return 'unknown'
  if (schema.$ref) {
    const name = schema.$ref.split('/').at(-1)
    if (!schema.$ref.startsWith('#/definitions/') || !definitions[name]) return 'unknown'
    return `Schemas[${JSON.stringify(name)}]`
  }
  if (schema.enum) return schema.enum.map((v) => JSON.stringify(v)).join(' | ') + ([schema.type].flat().includes('null') && !schema.enum.includes(null) ? ' | null' : '')
  if (schema.allOf) return schema.allOf.map((s) => type(s, indent)).join(' & ')
  const kinds = schema.type ? [schema.type].flat() : schema.properties ? ['object'] : []
  return kinds.map((kind) => one(kind, schema, indent)).join(' | ') || 'unknown'
}
function one(kind, schema, indent) {
  if (kind === 'integer' || kind === 'number') return 'number'
  if (kind === 'string' || kind === 'boolean' || kind === 'null') return kind
  if (kind === 'array') return `Array<${type(schema.items, indent)}>`
  if (kind !== 'object') return 'unknown'
  const names = Object.keys(schema.properties ?? {}).sort()
  if (names.length === 0) return 'Record<string, unknown>'
  const required = new Set(schema.required ?? [])
  const inner = `${indent}  `
  return `{\n${names.map((n) => `${inner}${key(n)}${required.has(n) ? '' : '?'}: ${type(schema.properties[n], inner)}\n`).join('')}${indent}}`
}

const names = Object.keys(definitions).sort()
writeFileSync(
  new URL('../src/schemas.ts', import.meta.url),
  `// Written by tools/make-types.mjs from the API description of Koha ${version}. Do not edit by hand.
// A field is optional unless Koha's description says it is always there: older versions of Koha have fewer fields, and some
// come only with \`embed\`.

/** The Koha release these shapes were taken from. */
export const SCHEMAS_FROM = '${version}'

/** Every record of the API under the name Koha gives it: \`Schemas['vendor']\`. */
export interface Schemas {
${names.map((n) => `  ${key(n)}: ${type(definitions[n], '  ')}\n`).join('')}}
`,
)
console.log(`${names.length} records from Koha ${version}`)
