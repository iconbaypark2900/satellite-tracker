# Standards

This project follows published standards, not house rules. Each row names the
standard, where it is published, and the check that enforces it here. Where
nothing enforces a standard yet, the row says so. Sources were last checked on
26 December 2026.

## TypeScript

There is no official TypeScript style guide. The official check is the compiler.

| Area | Standard | Enforced by |
| --- | --- | --- |
| Type checking | The compiler's [`strict`](https://www.typescriptlang.org/tsconfig/#strict) family | `pnpm lint` in CI |
| Lint | The sets Next.js publishes, [`core-web-vitals` and `typescript`](https://nextjs.org/docs/app/api-reference/config/eslint); the second carries the recommended set of [typescript-eslint](https://typescript-eslint.io/users/configs/) | `pnpm lint` in CI, no warnings on 26 December 2026 |
| React | [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) | Part of the set above |
| Doc comments | `/** ... */` comments in the [TSDoc](https://tsdoc.org/) form | Review |
| Tests | Orbital mechanics, passes, shadow and conjunctions | `pnpm test` in CI. **Not yet:** the React components have no tests |

## Orbital mechanics

| Area | Standard | Enforced by |
| --- | --- | --- |
| Element sets | [Two-line element format](https://celestrak.org/NORAD/documentation/tle-fmt.php) | The parser tests |
| Propagation | SGP4/SDP4 as in [Revisiting Spacetrack Report #3](https://celestrak.org/publications/AIAA/2006-6753/), through satellite.js | `pnpm validate` compares the result with [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/). Run by hand, not in CI |

## Security

| Area | Standard | Enforced by |
| --- | --- | --- |
| Known vulnerable packages | [GitHub Advisory Database](https://github.com/advisories) | `pnpm audit`, weekly and when a dependency changes |
| Risk list | [OWASP Top 10:2025](https://owasp.org/Top10/2025/) | Used as the checklist in review |

## Repository

| Area | Standard | Enforced by |
| --- | --- | --- |
| Commit messages and pull request titles | [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) | Review |
| Workflow permissions | [GitHub's secure use reference](https://docs.github.com/en/actions/reference/security/secure-use): the token can only read, and no action comes from a third party | `permissions:` in every workflow in `.github/workflows` |
| Licence | [SPDX](https://spdx.org/licenses/) identifier in the README, full text in `LICENSE` | Review |
