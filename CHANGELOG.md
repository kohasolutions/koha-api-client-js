# Changelog

## [1.0.1]

- `biblios` lists every record. Koha does not tell how many there are, and the list ended after the first 100. The same
  holds for `pages` with any other list whose number Koha does not tell

## [1.0.0]

First release.

- `Koha` with `patrons`, `items`, `biblios`, `holds`, `checkouts` and `libraries`: `get`, `find`, `list`
- Any other endpoint through `get`, `post`, `put`, `patch`, `delete`, `pages` and `request`
- Types of every record in the API of Koha 26.11
- Refusals explained with the setting or the permission to change
