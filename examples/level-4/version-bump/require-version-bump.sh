#!/usr/bin/env bash
# Born from: pull requests opened by the agent while package.json still carried the base branch version.
# What yours needs instead: the path to your own bump script and the PR commands your host actually uses.
#
# PreToolUse guard: refuses to let a pull request be opened while package.json still carries the
# version the branch started from. Wire it in .claude/settings.json against Bash tool calls.
#
# Exit codes are the hook contract: 0 lets the command through, 2 blocks it and hands stderr back to
# the model as the reason.

set -uo pipefail

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null)}"

if [ -z "$PROJECT_DIR" ] || [ ! -f "$PROJECT_DIR/scripts/version-bump.mjs" ]; then
  # Nothing to enforce outside a repository that has the script.
  exit 0
fi

payload="$(cat)"

command_text="$(
  PAYLOAD="$payload" node -e '
    try {
      const input = JSON.parse(process.env.PAYLOAD || "{}");
      process.stdout.write(String(input?.tool_input?.command ?? ""));
    } catch {
      process.stdout.write("");
    }
  ' 2>/dev/null
)"

# Only guard the commands that actually open a pull request.
case "$command_text" in
  *"glab mr create"* | *"gh pr create"*) ;;
  *) exit 0 ;;
esac

if check_output="$(cd "$PROJECT_DIR" && node scripts/version-bump.mjs --check 2>&1)"; then
  exit 0
fi

{
  echo "Blocked: the branch version has not been bumped, so this pull request would ship the version its base already carries."
  echo
  echo "$check_output"
  echo
  echo "Run 'npm run version:bump', commit the result, then open the pull request."
  echo "The rules live in the semantic-versioning skill."
} >&2

exit 2
