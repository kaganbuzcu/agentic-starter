#!/usr/bin/env node
// Run with: node .claude/hooks/protect-env.test.mjs
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOOK = join(dirname(fileURLToPath(import.meta.url)), "protect-env.mjs");
const DOT = "."; // keeps the literal filenames out of this file's own top level

const bashCases = [
  // reading the file, in every shape that actually opens it
  [`cat ${DOT}env`, "DENY", "cat dotenv"],
  [`cat ${DOT}env.local`, "DENY", "cat dotenv-local"],
  [`cat "${DOT}env.local"`, "DENY", "quoted path"],
  [`set -a; source ./${DOT}env.local`, "DENY", "source"],
  [`cp ${DOT}env.local /tmp/x`, "DENY", "copy out"],
  [`docker compose --env-file ${DOT}env.local down`, "DENY", "compose names the file"],
  // mentions that never open a file
  [`python3 - <<PY\ns = "${DOT}env.local"\nprint(s)\nPY`, "allow", "heredoc body"],
  [`grep -rn "\\${DOT}env" docs/`, "allow", "regex pattern"],
  [`npm run dev`, "allow", "project script"],
  [`echo hello`, "allow", "plain command"],
  // templates are committed on purpose
  [`cat ${DOT}env.example`, "allow", "example template"],
  // the exemption must not become a tunnel
  [`python3 - <<PY\nprint(1)\nPY\ncat ${DOT}env.local`, "DENY", "real read AFTER heredoc"]
];

const fileCases = [
  ["Read", `${DOT}env.local`, "DENY", "Read tool on dotenv-local"],
  ["Edit", `/abs/path/${DOT}env`, "DENY", "Edit tool on dotenv"],
  ["Write", `${DOT}env.production.local`, "DENY", "Write tool on prod dotenv"],
  ["Read", `${DOT}env.example`, "allow", "Read tool on template"],
  ["Read", "package.json", "allow", "Read tool on an ordinary file"]
];

function verdictOf(payload) {
  const result = spawnSync("node", [HOOK], { input: payload, encoding: "utf8" });
  return (result.stdout || "").includes('"permissionDecision":"deny"') ? "DENY" : "allow";
}

let failures = 0;

function report(passed, description, detail) {
  if (!passed) failures += 1;
  console.log(`  ${passed ? "OK  " : "FAIL"} ${description.padEnd(32)} -> ${detail}`);
}

for (const [command, expected, description] of bashCases) {
  const verdict = verdictOf(
    JSON.stringify({ hook_event_name: "PreToolUse", tool_name: "Bash", tool_input: { command } })
  );
  report(verdict === expected, description, `${verdict} (expected ${expected})`);
}

for (const [tool, filePath, expected, description] of fileCases) {
  const verdict = verdictOf(
    JSON.stringify({ hook_event_name: "PreToolUse", tool_name: tool, tool_input: { file_path: filePath } })
  );
  report(verdict === expected, description, `${verdict} (expected ${expected})`);
}

// The alarm layer runs against a throwaway directory with fake values, never against a real env file.
const FAKE_SECRET = "sk-test-9f2a4c8e1b7d";
const FAKE_SHORT = "3000";
const FAKE_CALLBACK = "http://localhost:8080/auth/callback";
const FAKE_EMAIL = "somebody@example.com";
const FAKE_DOMAINS = "example.com,example.org";
const FAKE_SECRET_URL = "https://example.com/hook/9f2a4c8e1b7d";
const sandbox = mkdtempSync(join(tmpdir(), "protect-env-"));

try {
  writeFileSync(
    join(sandbox, ".env.local"),
    [
      `API_SECRET=${FAKE_SECRET}`,
      `PORT=${FAKE_SHORT}`,
      `AUTH_REDIRECT_URL=${FAKE_CALLBACK}`,
      `TICKETS_USERNAME=${FAKE_EMAIL}`,
      `ALLOWED_EMAIL_DOMAINS=${FAKE_DOMAINS}`,
      `WEBHOOK_TOKEN=${FAKE_SECRET_URL}`,
      ""
    ].join("\n")
  );

  const alarmCases = [
    [`fetched ${FAKE_SECRET} from the api`, 2, "leaked value raises the alarm"],
    [`server listening on ${FAKE_SHORT}`, 0, "short value stays quiet"],
    ["nothing interesting here", 0, "clean output stays quiet"],
    [`redirecting to ${FAKE_CALLBACK}`, 0, "public url stays quiet"],
    [`author ${FAKE_EMAIL}`, 0, "email address stays quiet"],
    [`allowed domains ${FAKE_DOMAINS}`, 0, "domain list stays quiet"],
    // A sensitive KEY overrides the shape: this value is a plain URL, but the key calls it a token.
    [`posted to ${FAKE_SECRET_URL}`, 2, "sensitive key beats a public shape"]
  ];

  for (const [stdout, expectedCode, description] of alarmCases) {
    const result = spawnSync("node", [HOOK], {
      input: JSON.stringify({
        hook_event_name: "PostToolUse",
        tool_name: "Bash",
        cwd: sandbox,
        tool_response: { stdout }
      }),
      encoding: "utf8"
    });
    // The message names the KEY, never the value.
    const redacted =
      expectedCode !== 2 ||
      (!result.stderr.includes(FAKE_SECRET) &&
        !result.stderr.includes(FAKE_SECRET_URL) &&
        /API_SECRET|WEBHOOK_TOKEN/.test(result.stderr));
    report(
      result.status === expectedCode && redacted,
      description,
      `exit ${result.status} (expected ${expectedCode})${expectedCode === 2 ? `, redacted ${redacted ? "yes" : "NO"}` : ""}`
    );
  }
} finally {
  rmSync(sandbox, { recursive: true, force: true });
}

// A non-secret value that is already committed is public knowledge, so the alarm stays quiet.
const TRACKED_VALUE = "demo-workspace-slug-01";
const trackedSandbox = mkdtempSync(join(tmpdir(), "protect-env-tracked-"));

try {
  const git = (...gitArgs) => spawnSync("git", gitArgs, { cwd: trackedSandbox, encoding: "utf8" });
  git("init", "--quiet");
  git("config", "user.email", "test@example.com");
  git("config", "user.name", "Test");
  writeFileSync(join(trackedSandbox, "config.json"), `{ "slug": "${TRACKED_VALUE}" }\n`);
  writeFileSync(join(trackedSandbox, ".env.local"), `WORKSPACE_SLUG=${TRACKED_VALUE}\n`);
  git("add", "config.json");
  git("commit", "--quiet", "-m", "committed value");

  const result = spawnSync("node", [HOOK], {
    input: JSON.stringify({
      hook_event_name: "PostToolUse",
      tool_name: "Bash",
      cwd: trackedSandbox,
      tool_response: { stdout: `slug ${TRACKED_VALUE}` }
    }),
    encoding: "utf8"
  });
  report(result.status === 0, "committed value stays quiet", `exit ${result.status} (expected 0)`);
} finally {
  rmSync(trackedSandbox, { recursive: true, force: true });
}

console.log(failures === 0 ? "\n  all passed" : `\n  ${failures} test(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
