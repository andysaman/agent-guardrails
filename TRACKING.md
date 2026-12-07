# Tracking

Open work and recently shipped items for this demo. Product intent stays in `README.md`; agent conventions stay in `AGENTS.md`.

Update this file in the **same PR** that finishes or starts tracker-shaped work. Do not mirror status tables into the README or `AGENTS.md`.

## Open

### Demo / product polish

| ID | Item | Issue | Notes |
| --- | --- | --- | --- |
| 1 | **Reuse in another project** — wire the same hook engine into a second repo so protection lives with the project that needs it | [#4](https://github.com/andysaman/agent-guardrails/issues/4) (Claude Code host; nearest concrete port) | Prefer a consuming-repo or second-host demo over forking the engine |
| 2 | **Session onboard** — on chat start, confirm the engine is loaded and inject a one-line status | — | |
| 3 | **Bounded tasks** — name a few checks (`test`) and treat exit 0 as done | — | |

### Toward a stronger security control

Still shell-hook scoped; not a supply-chain scanner.

| ID | Item | Issue | Notes |
| --- | --- | --- | --- |
| 4 | **Adversarial fixture suite** — freeze known bypass shapes (`zsh`/`dash`, download-then-run, odd wrappers) as regression tests | [#1](https://github.com/andysaman/agent-guardrails/issues/1) | Each new rule ships with allow/deny/ask cases that try to sneak past it |
| 5 | **Argv-aware matching** — split simple pipelines/chains into command words before classify | [#1](https://github.com/andysaman/agent-guardrails/issues/1) | Path shells, `sudo` flags, and quoted refs should stop depending on one mega-regex |
| 6 | **Decision audit log** — append allow/deny/ask + rule id + command hash locally | — | Reviews can prove the gate ran |
| 7 | **Project policy overlay** — enable/disable rules and protected refs without forking the engine | — | Config next to the hook; registry stays the compile-time default |
| 8 | **Hook coverage map** — document which agent actions this gate sees vs misses (shell only today) | — | Add the next Cursor hook surface only when it closes a real gap |

## Shipped

| When | Item | PR / issue |
| --- | --- | --- |
| 2026-12-06 | Fail closed on bad input — deny invalid/missing hook JSON and empty commands; keep **ask** for intentional judgment | [#2](https://github.com/andysaman/agent-guardrails/issues/2), [#7](https://github.com/andysaman/agent-guardrails/pull/7) |
| 2026-12-06 | Bootstrap-safe Cursor entry — committed `.cursor/hooks/run-gate.mjs` with frozen npm-only allowlist until `dist/` exists | [#5](https://github.com/andysaman/agent-guardrails/issues/5), [#6](https://github.com/andysaman/agent-guardrails/pull/6) |
| 2026-11-07 | `SECURITY.md` + Dependabot | [#3](https://github.com/andysaman/agent-guardrails/pull/3) |

## How to update

1. **Finish an open item** — implement + tests in the PR; move the row from **Open** to **Shipped** (date, short name, issue/PR links); renumber only if you must (stable IDs are preferred).
2. **Start new tracker-shaped work** — open a GitHub issue from the issue template; set **Tracker ID** to an existing open ID or `new`; add or adjust the **Open** row here in the same PR when the scope is accepted.
3. **Non-roadmap fixes** — skip this file unless the change completes or replaces a listed item.
