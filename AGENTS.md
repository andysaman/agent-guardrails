# Agent notes

Contributor and agent guidance for this Cursor demo. Product intent is in `README.md`. Open/shipped work is in `TRACKING.md`. Prefer small, focused changes. Keep this file evergreen (conventions only—no status tables).

## Don't

- Add runtime dependencies, a bundler, or a framework
- Grow past the current open tracker item without finishing it
- Invent employer names, metrics, or proprietary details
- Write long policy docs when a check will do
- Put rule-specific policy in `engine.ts` or `run-gate.ts` (hooks.json only gets the shared `shellMatcher`)
- Treat this repo as a replacement for Snyk, Socket, or similar dependency scanners
- Point the Cursor hook at TypeScript sources — hooks.json runs `.cursor/hooks/run-gate.mjs`, which delegates to compiled `dist/run-gate.js`
- Expand the bootstrap allowlist in `.cursor/hooks/bootstrap-policy.mjs` (prefer env `install` that builds `dist/` instead)
- Paste open/shipped status into `README.md` or this file (update `TRACKING.md` instead)

## Tracking (`TRACKING.md`)

- **Read** `TRACKING.md` when choosing or finishing work; link tracker IDs in issues/PRs.
- **Finish an item** in the same PR as the code: move the **Open** row to **Shipped** (UTC date is fine, short name, issue + PR links). Prefer stable IDs over renumbering the whole table.
- **Start tracker-shaped work** with the GitHub issue template (`.github/ISSUE_TEMPLATE/guardrail-work.yml`): fill deny/ask/allow examples and acceptance checkboxes; set **Tracker ID**; add or adjust the **Open** row here when scope is accepted.
- **Non-roadmap fixes** skip `TRACKING.md` unless they complete or replace a listed item.
- When an issue’s Tracker ID is not `none`, the finishing PR must update `TRACKING.md`. Touch `README.md` only if product intent, quick start, or documented enabled-rule behavior changes.

## Quirks

- **Node 22.12+ or 24+.** Hook runtime is plain ESM in `dist/`. Tests/demo use Node type stripping on `src/`.
- **Author in TypeScript; emit a lean `dist/`.** Source keeps `.ts` import specifiers; `rewriteRelativeImportExtensions` rewrites them on emit. Build excludes tests, examples, and demo.
- **Zero runtime deps.** Tests use `node:test` + `node:assert/strict` on `src/`. Dev-only: Biome, TypeScript.
- **Shared types live in `src/types.ts`.** Rules import types only; they do not import each other.
- **Hook stays generic.** `src/run-gate.ts` → `dist/run-gate.js` never names a rule.
- **Committed bootstrap entry.** `.cursor/hooks/run-gate.mjs` is always present; it denies by default until `dist/` exists, then delegates. See `.cursor/hooks/AGENTS.md`.
- **`npm run build` (also via `prepare`)** so the real gate is available; cloud env `install` should build `dist/` for your agents.
- **Style is enforced by Biome.** Prefer `npm run lint:fix` over hand-formatting; do not bypass `npm run lint`.

## Progressive disclosure

| Path | When |
|------|------|
| `TRACKING.md` | Picking, scoping, or finishing roadmap-shaped work |
| `src/AGENTS.md` | Editing under `src/` (engine, registry, rules) |
| `.cursor/hooks/AGENTS.md` | Editing hook wiring |
| `.cursor/rules/gate.mdc` | Auto-attaches for `src/**` and `.cursor/hooks/**` (Cursor globs) |
| `README.md` | Scope, quick start, enabled rules |

Open this folder as a **Cursor workspace root** (or add it as one root in a multi-root workspace) so root `AGENTS.md`, nested `AGENTS.md`, hooks, and `.cursor/rules` load. Opening it only as a nested folder under another workspace root is not enough unless that parent workspace also bridges these rules.
