# Contributing

## Set up and check

```bash
corepack enable
pnpm install
pnpm lint        # ESLint, then the TypeScript compiler
pnpm test        # the orbital-math tests
pnpm build
```

CI runs the same commands. A pull request is merged only when CI passes.

## Rules

- Follow the published standards listed in [docs/STANDARDS.md](docs/STANDARDS.md).
  They are enforced by the checks above, not by taste.
- Fix a finding; do not silence it. An exception needs its reason beside it.
- A bug fix comes with a test that fails without it.
- A change to the propagation or look-angle code is checked with `pnpm validate`,
  and `docs/VALIDATION.md` is updated with what it printed.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
  `fix: ...`, `feat: ...`, `docs: ...`, `test: ...`, `chore: ...`.

## Security

Do not open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).
