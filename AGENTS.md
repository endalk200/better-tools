# AGENTS

## Repository layout

- `apps/*` - publishable CLI applications
- `packages/*` - shared code and shared configs
- `.changeset/*` - release notes and versioning metadata

## Required checks before handoff

Run from repository root:

```sh
bun run lint
bun run check-types
bun run test
bun run build
bun run format:check
```
