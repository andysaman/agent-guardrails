/**
 * Fail-closed bootstrap when dist/run-gate.js is missing.
 *
 * This allowlist is intentionally tiny and frozen. Prefer building dist
 * (local `npm run build` or cloud env `install`) over adding exceptions.
 */

/** @typedef {{ permission: "allow" | "deny" | "ask"; user_message?: string; agent_message?: string }} ShellDecision */

const DENY_REASON =
  "Gate not built yet (missing dist/run-gate.js). Run `npm install` or `npm run build`, then retry. Bootstrap mode denies everything except those commands.";

/**
 * Tokens that must never run through bootstrap allow — deny even if wrapped.
 * Keep this list broad; do not whittle it down to “unblock” an agent.
 */
const FORBIDDEN =
  /\b(?:git|curl|wget|sudo|npx|node|bun|yarn|pnpm|bash|sh|zsh|dash|eval|python|perl|ruby|chmod|rm)\b|[|`$]|<\(|\$\(/i;

/** Single-segment allowlist only. No shells, no other package managers, no flags that skip scripts. */
const ALLOWED_SEGMENT = [
  /^npm\s+(install|ci)(?:\s+--(?:no-fund|no-audit|prefer-offline))*\s*$/,
  /^npm\s+run\s+(?:build|prepare)\s*$/,
];

/**
 * Decide while dist is missing. Deny by default.
 * @param {string} command
 * @returns {ShellDecision}
 */
export function decideBootstrap(command) {
  const trimmed = command.trim();
  if (!trimmed) {
    return deny(DENY_REASON);
  }

  // Only humble `&&` chaining. No pipes, `;`, or `||`.
  if (/[;|`]|\|\|/.test(trimmed)) {
    return deny(DENY_REASON);
  }

  if (FORBIDDEN.test(trimmed)) {
    return deny(DENY_REASON);
  }

  const segments = trimmed.split(/\s*&&\s*/).map((part) => part.trim());
  if (segments.length === 0 || segments.some((part) => part.length === 0)) {
    return deny(DENY_REASON);
  }

  for (const segment of segments) {
    if (FORBIDDEN.test(segment) || !ALLOWED_SEGMENT.some((re) => re.test(segment))) {
      return deny(DENY_REASON);
    }
  }

  return { permission: "allow" };
}

/** @param {string} reason @returns {ShellDecision} */
function deny(reason) {
  return {
    permission: "deny",
    user_message: reason,
    agent_message: reason,
  };
}
