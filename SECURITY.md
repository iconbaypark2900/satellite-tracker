# Security policy

This is a web application that shows public orbital data. It has no accounts and
stores nothing about a visitor on a server.

## Reporting a vulnerability

Please do not open a public issue for a security problem. If this repository's
**Security** tab offers "Report a vulnerability", use that: it keeps the report
private until there is a fix. If it does not, open an issue that asks for a
private channel and says nothing about the problem itself.

What helps: the version or commit, what an attacker would gain, and the
smallest reproduction you can manage.

This is a maintained project, not a funded programme with a service level. It
will tell you honestly where a report stands.

## What counts

**In scope**

- Running code in a visitor's browser, for example through a crafted element set or satellite name.
- Making the API routes fetch an address they were not written to fetch.
- A vulnerable dependency that this project's own code makes reachable.

**Out of scope**

- A wrong orbit or pass time. That is a bug, and a public issue is the right place for it.
- Problems in Celestrak, NOAA, JPL Horizons or OpenStreetMap.

## How the project guards itself

ESLint and the TypeScript compiler run on every change, and the dependencies are
audited every week. The full list is in [docs/STANDARDS.md](docs/STANDARDS.md).
