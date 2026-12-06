# Hook wiring

Cursor entry: committed `.cursor/hooks/run-gate.mjs` → compiled `dist/run-gate.js` (from `src/run-gate.ts`).

- Keep stdin/stdout and other I/O in `src/run-gate.ts` once `dist/` exists.
- Do not import rule modules from the hook — the engine loads `registry.ts`.
- Do not rename the hook entry when adding or removing guardrails.
- `.cursor/hooks.json` must run `node .cursor/hooks/run-gate.mjs` with `failClosed: true`.
- When editing engine or registry behavior, follow `src/AGENTS.md`.

## Bootstrap when `dist/` is missing

`run-gate.mjs` is always in git so a clean clone cannot deadlock (`MODULE_NOT_FOUND` + fail-closed). Until `dist/run-gate.js` exists it uses `bootstrap-policy.mjs`.

**Frozen allowlist (do not expand without a security review):**

- `npm install` / `npm ci` (optional `--no-fund`, `--no-audit`, `--prefer-offline` only)
- `npm run build` / `npm run prepare`
- Humble `&&` chains of the above only

**Never add to the allowlist:** `git`, `curl`, `wget`, shells, `npx`, `node`, other package managers, `--ignore-scripts`, pipes, `||`, `;`, or “temporary” agent unblocks.

Prefer building `dist/` in the **personal cloud environment `install`** (owner-only) over widening this list for every clone. Expanding the allowlist is a security regression, not DX polish.
