#!/usr/bin/env node
/**
 * Keeps the VALUES in this repo's env files out of an agent's reach, and out of
 * the transcript. Wired in .claude/settings.json for Claude Code. Run the tests
 * with `node .claude/hooks/protect-env.test.mjs`.
 *
 * Two layers, and they are not equally strong. That asymmetry is the whole
 * design, so it is worth stating plainly:
 *
 *   PreToolUse   REAL protection. The tool has not run yet, so denying here
 *                means the value is never read and never reaches the model.
 *
 *   PostToolUse  ALARM ONLY. Measured, not assumed: a `PostToolUse` hook does
 *                receive `tool_response` (including `stdout`), but exiting 2
 *                does NOT suppress it. The output still lands in the
 *                transcript; the exit only appends a warning. So this layer
 *                tells you a leak happened. It cannot undo one.
 *
 * Everything that actually protects a secret therefore lives in the first
 * layer, and the second exists to catch the path nobody predicted.
 *
 * Exempt by design: `*.example`, `*.sample`, `*.template`. Those are templates
 * with empty keys, they are committed on purpose, and agents are meant to
 * maintain them.
 */
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const EXEMPT_SUFFIX = /\.(example|sample|template)$/i;

/** `.env`, `.env.local`, `.env.production.local` and friends. */
function isProtectedEnvPath(candidate) {
  if (!candidate) return false;
  const name = basename(candidate.trim().replace(/^["']|["']$/g, ""));
  if (EXEMPT_SUFFIX.test(name)) return false;
  return /^\.env(\.|$)/i.test(name);
}

/**
 * Strip the parts of a command that MENTION a filename without opening it.
 *
 * Two of them, both found by this hook blocking legitimate work:
 *
 *   Heredoc bodies. `python3 - <<'PY' ... PY` carries a script, and a filename
 *   inside it is a string literal in another language, not a file this shell
 *   opens. Writing the documentation for this very hook tripped on it.
 *
 *   Regex patterns. `grep -rn "\.env" docs/` searches OTHER files for the text.
 *   The backslash is the giveaway: a real path never needs to escape its dot.
 *
 * Both are narrow on purpose. `cat .env.local` and `cat ".env.local"` still get
 * caught, because those genuinely open the file.
 */
function stripNonOpeningMentions(command) {
  return command
    .replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?^\s*\2\s*$/gm, " ")
    .replace(/(['"])(?:(?!\1)[^\\]|\\.)*\\\.(?:(?!\1)[^\\]|\\.)*\1/g, " ");
}

/**
 * Pull anything that looks like an env-file path out of a shell command.
 *
 * Deliberately greedy after the stripping above: it matches `.env`,
 * `./.env.local` and `$PWD/.env.local` alike. A false positive costs one
 * refused command with an explanation; a false negative costs a leaked
 * password.
 */
function envPathsInCommand(command) {
  const scanned = stripNonOpeningMentions(command);
  const matches = scanned.match(/[\w./~$-]*\.env(?:\.[\w-]+)*/gi) ?? [];
  return matches.filter(isProtectedEnvPath);
}

function deny(reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason
      }
    })
  );
  process.exit(0);
}

// The key NAMES belong in a committed `.env.example` (or in the rules file), so
// an agent never needs the real file to learn what exists.
const ADVICE =
  "Never open the file to find out what is in it. Key names live in `.env.example`, which is " +
  "readable. Run the project through its own scripts, which load the file without naming it in the " +
  "command. If a specific value is genuinely needed, ask the developer for that one key by name.";

function handlePreToolUse(input) {
  const tool = input.tool_name;
  const args = input.tool_input ?? {};

  if (tool === "Read" || tool === "Edit" || tool === "Write" || tool === "NotebookEdit") {
    const path = args.file_path ?? args.notebook_path;
    if (isProtectedEnvPath(path)) {
      deny(
        `Blocked: ${basename(String(path))} holds live secrets and its contents must not enter the transcript. ${ADVICE}`
      );
    }
    return;
  }

  if (tool === "Bash") {
    const command = String(args.command ?? "");
    const hits = envPathsInCommand(command);
    if (hits.length > 0) {
      deny(
        `Blocked: this command names ${[...new Set(hits)].join(", ")}, which hold live secrets. ` +
          `Any command that can print, copy, diff or pipe those files is refused, because the value ` +
          `would land in the transcript. ${ADVICE}`
      );
    }
  }
}

/**
 * The alarm layer. Reads the protected files (this process is the trusted
 * side), then looks for their values in whatever the tool returned.
 *
 * Short and low-entropy values are skipped: `true`, `3000`, `localhost:8080`
 * and the like appear in ordinary output and would fire constantly, which is how
 * an alarm gets ignored.
 *
 * Length alone was not enough. In real use the alarm fired on an auth callback
 * URL, a ticketing site URL and a work email address. All three are longer than
 * the threshold and all three are public. An alarm that fires on those trains its
 * reader to ignore it, which costs more than it protects. So a candidate has to
 * survive three questions, in this order:
 *
 *   Does the KEY name say secret? Then it stays sensitive whatever it looks like,
 *   because a key called `OAUTH_CLIENT_SECRET` holds a secret even when its value
 *   happens to look like a URL.
 *
 *   Does the VALUE have a public shape? A URL with no credentials and no query
 *   string, an email address, a hostname, a number, a boolean, or a comma list of
 *   those. None of them is a credential, and they turn up in ordinary output.
 *
 *   Is the value already in a tracked file? Then it is not a leak, it is public
 *   knowledge in this repo. For a sensitive key the same answer means the
 *   opposite: the secret is committed, and the alarm says so.
 */
const MIN_SECRET_LENGTH = 12;

/** A key whose name names a credential. Shape never exempts one of these. */
const SENSITIVE_KEY =
  /(SECRET|TOKEN|PASSWORD|PASSPHRASE|CREDENTIALS?|SIGNATURE|PRIVATE|_KEY|KEY_|^KEY$|SAS|CONNECTION_STRING)/i;

function isPublicUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (!/^https?:$/.test(url.protocol)) return false;
  // Credentials in the userinfo and tokens in the query string are exactly how a
  // URL carries a secret, so those are not public.
  return !url.username && !url.password && !url.search;
}

const EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;
const HOSTNAME = /^(?:\*\.|\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const NUMERIC = /^\d+$/;
const BOOLEAN = /^(?:true|false)$/i;

/**
 * A value nobody would call a credential. Comma lists are split, because
 * `ALLOWED_EMAIL_DOMAINS` and its kind hold several of these in one value.
 */
function hasPublicShape(value) {
  const parts = value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return false;
  return parts.every(
    (part) =>
      NUMERIC.test(part) ||
      BOOLEAN.test(part) ||
      EMAIL.test(part) ||
      HOSTNAME.test(part) ||
      isPublicUrl(part)
  );
}

/**
 * Only consulted when a value actually appears in the output, so the cost lands
 * on the rare path. Fails closed: a git that cannot answer leaves the alarm alone.
 */
function isTracked(cwd, value) {
  const result = spawnSync("git", ["grep", "--fixed-strings", "--quiet", "-e", value], {
    cwd,
    timeout: 5000,
    encoding: "utf8"
  });
  return result.status === 0;
}

/**
 * Discovered rather than listed, so a new `.env.<something>.local` is covered
 * the day it appears instead of the day someone remembers to edit this file.
 */
function protectedFiles(cwd) {
  try {
    return readdirSync(cwd).filter(isProtectedEnvPath);
  } catch {
    return [];
  }
}

/** Every candidate, with the key it came from, because the alarm names keys and never values. */
function protectedEntries(cwd) {
  const entries = new Map();
  for (const file of protectedFiles(cwd)) {
    let text;
    try {
      text = readFileSync(resolve(cwd, file), "utf8");
    } catch {
      continue;
    }
    for (const line of text.split("\n")) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/i);
      if (!match) continue;
      const key = match[1];
      const value = match[2].trim().replace(/^["']|["']$/g, "");
      if (value.length < MIN_SECRET_LENGTH) continue;
      entries.set(`${key}=${value}`, { key, value, sensitive: SENSITIVE_KEY.test(key) });
    }
  }
  return [...entries.values()];
}

function handlePostToolUse(input) {
  const blob = JSON.stringify(input.tool_response ?? "");
  if (!blob) return;

  const cwd = input.cwd ?? process.cwd();
  const leaked = [];
  const committed = [];

  for (const entry of protectedEntries(cwd)) {
    if (!blob.includes(entry.value)) continue;
    if (!entry.sensitive && hasPublicShape(entry.value)) continue;

    const tracked = isTracked(cwd, entry.value);
    if (!entry.sensitive && tracked) continue;

    leaked.push(entry.key);
    if (tracked) committed.push(entry.key);
  }

  if (leaked.length === 0) return;

  const escalation = committed.length
    ? ` ${committed.join(", ")} also appears in a tracked file, so the secret is committed: it has to be ` +
      `rotated AND removed from the repository, not just from this transcript.`
    : "";

  process.stderr.write(
    `SECRET LEAK: output from ${input.tool_name} carries the value of ${leaked.join(", ")} from a protected ` +
      `env file. This warning CANNOT unsend it: the output is already in the transcript. Tell the user ` +
      `immediately, stop using that path, and treat the affected credentials as exposed.${escalation}\n`
  );
  process.exit(2);
}

function main() {
  let input;
  try {
    input = JSON.parse(readFileSync(0, "utf8"));
  } catch (cause) {
    // Fail CLOSED on the protecting layer. A hook that cannot read its own
    // input cannot claim a command is safe. PostToolUse is only an alarm, so a
    // broken parse there must not wedge the session.
    process.stderr.write(`protect-env-values: unreadable hook input (${cause}). Refusing.\n`);
    process.exit(2);
  }

  try {
    if (input.hook_event_name === "PreToolUse") handlePreToolUse(input);
    else if (input.hook_event_name === "PostToolUse") handlePostToolUse(input);
  } catch (cause) {
    if (input.hook_event_name === "PreToolUse") {
      deny(
        `protect-env-values failed while checking this call (${cause}). Refusing rather than guessing.`
      );
    }
    process.exit(0);
  }
  process.exit(0);
}

main();
