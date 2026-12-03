# Agentic Development Starter Guide

**English** · [Türkçe](guide-tr.md)

October 2026 edition. The guide is updated as part of this repository.

## How to use this guide

This guide is for people who want to start working with agentic workflows. If you have used AI so far to ask questions in a browser, to complete code or for vibecoding, it takes you step by step from there to handing work over to agents and managing them.

**A real task is your practice ground.** Pick a small but real task for yourself: a tool you have wanted to build for a long time, a tedious chore that keeps coming back in your job, or a side project you left half done. The goal is not to finish that task. The goal is to learn how to manage agents while you work on it. The product shows up on its own, as a by-product of the process.

**Pick the reading path that fits you.** You do not need to read the guide from start to finish:

| Who are you? | Reading order |
| --- | --- |
| A developer | The core idea → Before you start → Levels 0–5 → How to learn |
| Not a developer | The core idea → Before you start → A path for non-developers |
| You finished the levels | Appendix C (ready-made packages) → Appendix D (advanced tips) |

The most effective path is still to take on the same task together with a developer: one of you knows the work, the other knows the tool.

**Which tool?** The guide applies to three tools: Claude Code, OpenCode and GitHub Copilot. The concepts do not depend on the tool. The concrete examples in the levels use Claude Code, because the harness this guide is based on was built with it. If you use OpenCode or Copilot, **Appendix A** maps every file path and command to your tool in a single table.

**Lasting knowledge and current facts are kept apart.** Concepts, levels and principles age slowly. Prices, model names and install commands can change within weeks. That is why all of them sit, dated, in **Appendix B**. When a fact goes stale, only that appendix is updated.

**Every level follows the same pattern.** First you read what you will learn and why it matters. Then comes a short task you apply to your chosen task, and the criteria that show you have finished the level. Some levels also carry budget notes.

**Go at your own pace.** The levels are not an exam or a ranking. When you finish a level, write a note of two or three lines in a `NOTES.md` file at the root of the repository: What did you try, what worked, where did you get stuck? These notes become raw material for the next level, and they guide the next person who walks the same path.

**Ask when you get stuck.** You can ask the coach in this repository (`/coach`) any question about the guide. If you find something missing or wrong in the guide, open an issue on the repository's GitHub page.

## The core idea: an agent is a new hire

Think of the agent as a very capable person you have just hired. They are fast, they never tire and they know something about almost everything. Their only problem: they do not know your company, your project or you. On top of that, they start every new session as if it were their first day at work, so their context is empty each time. Every concept in this guide is a part of managing this new hire.

Vibecoding means giving this new hire work without any onboarding. Work gets done, even quickly. But when you ask for the same thing a second time you get a different result; there is no consistency. You explain everything from scratch every time and correct the same mistakes over and over. This way of working is tiring, the quality of the output is low and the cost is higher.

What sets agentic work apart from vibecoding is not the tool but the way of managing. The worker, the AI model, is the same. But now it works inside a setup where it has been onboarded, its procedures are written down and its output passes quality control. This setup is called the **harness**. You stop being the person who does the work and become the person who describes the work and checks the result.

**The golden rule of the harness:** Every mistake comes back into the setup as a new item. When the agent makes a mistake, you do not stop at fixing that one mistake. You add a new line to a rule, a skill or a check, so that the same mistake does not happen again.

The table below is a map of the concepts; you do not need to memorise it now. You will see each concept in detail at the level where you first use it. The file paths for each tool are in Appendix A.

| Concept | In the analogy | What it does | First used in |
| --- | --- | --- | --- |
| Context | The worker's desk | Everything the agent has and knows at that moment. It is limited; when it fills up with irrelevant information, speed and quality drop and cost rises. | Level 0 |
| Rules file | The onboarding document on the desk | General rules read at the start of every session. For example: "Run the tests with npm test." | Level 1 |
| Command | A written procedure | A named version of a task you give often; something like /fix-bug starts a workflow from start to finish. | Level 2 |
| Skill | A skill learned on the job | "This is how we do it here" knowledge; loaded only when needed. | Level 2 |
| Subagent | A specialist colleague | A specialist with its own role, its own tools and a clean desk; it reports only the result back to the main session. | Level 3 |
| Permission | The worker's signing authority | Decides which work the agent may do on its own and where it must wait for approval. | Level 4 |
| Hook | Quality control at the door | An automatic check that is not left to the agent's initiative; for example a check that stops reading .env files. | Level 4 |
| MCP | A line to the outside world | Access to systems such as Jira, a browser or a database. | Level 4 |
| Memory | The worker's own notebook | Notes the agent keeps while it works; for example "This user wants reports as tables." | Not used |

Never trust memory with a critical rule: everything important goes into the rules file, and memory is only a helper.

## Before you start: the data rule, tools and budget

You do not need to spend money to start. With OpenCode and free models you can complete every level from 0 to 3. The list of options, their prices and the install commands are in **Appendix B**.

### The rule that never changes: confidential data

**Confidential data goes only into approved tools.** If your company provides its own AI gateway or corporate accounts, do work that involves company data, customer code or confidential information only there. If you do not know which tool is approved, ask first.

**Never put customer code, customer data or confidential company information into personal or free accounts.** On most of these plans, what you enter may be used to train models. If the task you picked involves confidential data, use the approved tools or work with fake data.

**Do not leave secrets where the agent can reach them.** You will see in Level 4 how to protect secrets such as connection strings and API keys.

### Budget strategy

Do experiments, retries and small jobs with a free model. Keep the paid account for steps that need heavy thinking, such as writing a plan or solving a stubborn bug. A tight budget does not make harness discipline unnecessary. On the contrary, it makes every waste visible.

### Write the harness in English

Write your rules files, skills and commands in English, even if you chat with the agent in another language. The reason is token cost. Model tokenizers are trained mostly on English text, so in many other languages, especially agglutinative ones such as Turkish, Finnish or Hungarian, the same sentence is split into more pieces. Research shows, for example, that Turkish is split into clearly more tokens per word than English ([Tokens with Meaning, 2025](https://arxiv.org/html/2508.14292v2)).

In one short file the difference may look small. But a rules file is not read once and put aside: it is sent to the model again at every step the agent takes. A 2,000 token file means 400,000 input tokens in a session of 200 steps. Prompt caching lowers this cost but does not remove it. As you add skills and commands, the difference multiplies.

**If you pay per token, this difference comes straight out of your budget.** On free models limited by the number of requests the effect is smaller, but the file still takes up room in a 200k context. To see the difference yourself, load the same rules file in your language and in English, and compare the space each takes with `/context` in Claude Code.

### Two more saving habits

- When a job is done, do not start a new one in the same session. Open a new session.
- Show the agent only the files that matter for the job, not the whole project.

## Level 0 · Your first handover

At this level you stop copying and pasting, hand the work to the agent and learn to read the change it makes. In a browser chat you carried the context yourself; an agent opens your project, reads it, changes it and runs it on its own.

1. Install your tool and connect it to your account. The install commands are in Appendix B.
2. Clone this repository for your task, or create a new folder and run `git init` in it. Git is essential here, because you need to be able to undo every step the agent takes.
3. Start in plan mode. In plan mode the agent does not edit files; it only studies the project and proposes a plan. In Claude Code, press Shift+Tab until plan mode shows in the status bar; for the other tools see Appendix A. Describe what you want and ask for a plan only, not code yet.
4. Read the plan and correct anything missing or wrong. Then leave plan mode and let the agent carry out the plan.
5. Review the change with `git diff`. Ask the agent about every line you do not understand, and never commit code you do not understand.

**Task: ask for the same thing twice.** Take a small piece of the task you picked. Give the same one-sentence request in two separate sessions and compare the two results. You will see different names, different file structures and different decisions. Each of these differences is a rule the agent does not know and you have not written yet.

**Completion criteria:**

- [ ] The agent did a small piece of your task, and you committed it.
- [ ] You can explain every line of the diff to someone else.
- [ ] You listed the differences between the two sessions in your `NOTES.md` file. This list is the raw material for Level 1.

**Budget note:** This whole level can be done with OpenCode and free models.

## Level 1 · The onboarding document

At this level you write the onboarding document the agent finds on its desk every morning: the rules file. It is the first cure for the "same request, two different results" problem you saw in Level 0.

**Where does the rules file live?** Rules have two layers. Rules that hold in all your projects go into a global file; rules that belong to one project go into that project's rules file. In Claude Code the project file is `CLAUDE.md` at the root and the global file is `~/.claude/CLAUDE.md`; you can create a first draft with the `/init` command. Add the project file to git so that your teammates work with the same rules. The equivalents in the other tools are in Appendix A.

**If your team uses different tools,** gather the shared rules in a single `AGENTS.md` file. OpenCode and Copilot read this file directly. For Claude Code, add the line `@AGENTS.md` to `CLAUDE.md`; Claude Code can import other files with this syntax.

**How do you write a rules file?** Start from the draft your tool creates, but do not leave it as it is. The file is read again in every session, so every line you put in it has a cost; Claude Code warns you about a `CLAUDE.md` over 40,000 characters. According to Anthropic's Claude Code guide, bloated rules files make the agent miss the instructions that actually matter. The guide recommends treating this file like code: review it regularly, delete lines you do not need, and check whether each change really changes the agent's behaviour.

| Belongs in the rules file | Does not belong in the rules file |
| --- | --- |
| Test, lint and build commands | Detailed API documentation (keep it in a separate file, read when needed) |
| Folder structure and naming rules | Instructions for jobs done once a month (these become skills in Level 2) |
| Files and folders that must not be touched | The long story of past decisions |
| The way of working that applies to every task | Details specific to a single task |

**The most valuable rule: the scope block.** Ask the agent to summarise in five lines what it understood before it starts any task. This block catches the most expensive mistake of vibecoding: doing the wrong job well. On small and medium tasks the agent writes the block and carries on; if you see something it got wrong, you stop it. On large tasks it waits for your approval, because that is where a misunderstanding costs the most. You can add the section below to the rules file of all three tools unchanged:

```markdown
## Before every task

Write a scope block:

- What: the task in one sentence
- Where: files and screens involved, and how you found them
- Size: small / medium / large
- Assumptions: what you assumed without asking
- Out of scope: what you will deliberately not do

If the size is large, stop and wait for my confirmation.
Otherwise, continue.
```

**The mistake → rule loop.** When the agent makes a general mistake, do not fix it yourself. First have the agent fix it, then say: "Suggest an item for the rules file so that this mistake does not happen again." Read the suggestion, shorten it and add it to the file.

**Task.** Turn the list of differences you wrote in your `NOTES.md` file in Level 0 into rules file items, and add the scope block. Then give the same one-sentence request in a third session and compare the result with the first two.

**Completion criteria:**

- [ ] Your rules file is in git and is no longer than 100 lines.
- [ ] The agent starts every task with a scope block and waits for your approval on large tasks.
- [ ] You turned at least one mistake into a rule, and that mistake did not come back in the next session.
- [ ] You wrote in your `NOTES.md` file how much the third result differs from the first two.

## Level 2 · Commands and skills

At this level you turn the tasks you give often into commands, and your "this is how we do it here" knowledge into skills. Instead of explaining the same thing at length every time, you only say the name of the procedure.

**The difference between the two is a difference of role.** You call a command; it says which work is done in which order. The agent loads a skill by itself when it needs it; a skill says to which standard a piece of work is done. A command can draw on several skills while it runs.

**In Claude Code the two have merged into one system.** The file `.claude/commands/fix-bug.md` and the file `.claude/skills/fix-bug/SKILL.md` both create the same `/fix-bug` command. The frontmatter decides the role:

| What do you want? | Frontmatter | Who can start it? |
| --- | --- | --- |
| Command (workflow) | `disable-model-invocation: true` | Only you, with `/name` |
| Skill (standard) | No extra field; a good `description` is enough | The agent itself, or you |

Create new files under `.claude/skills/`; old `.claude/commands/` files keep working. In OpenCode and Copilot, commands and skills still live in separate folders (Appendix A).

**Your first command: a small fix-bug.** In Level 5 you will see a real fix-bug flow with 12 steps; that flow also started with these six lines. Save the file as `.claude/skills/fix-bug/SKILL.md` and call it with a sentence such as `/fix-bug the login button does not show on mobile`. The `disable-model-invocation` line stops the agent from starting this flow on its own initiative; only you should start a flow that creates branches and runs tests.

```markdown
---
name: fix-bug
description: Fix a bug from a free-text description
argument-hint: [bug description]
disable-model-invocation: true
---

Bug: $ARGUMENTS

1. Ask me clarifying questions until the bug is unambiguous.
2. Write the scope block (see CLAUDE.md).
3. Reproduce the bug before changing any code.
4. Find the root cause. Apply the smallest fix that addresses it.
5. Run the tests and linter. Fix anything you broke.
6. Report: root cause, fix, changed files, what you did not do.
```

**Your first skill: a standard.** A skill is a folder that holds a `SKILL.md` file, for example `.claude/skills/error-handling/SKILL.md`. The `description` field at the top of the file is its most important line, because the agent decides whether to load a skill by reading this description. So write concretely when the skill should be used:

```markdown
---
name: error-handling
description: Use when writing or changing code that handles API errors, form validation errors or unexpected exceptions in the UI.
---

- Generic API errors: show a tooltip with the message from the error contract.
- Session errors (401): redirect to the login page.
- Validation errors: render the message inside the related form field.
```

Error handling, the shape of API calls, a report format: any topic that has to stay consistent is a good skill candidate. Try writing your first skill with Anthropic's skill-creator skill: it builds the skill together with you by asking you questions, then helps you improve it.

**A warning.** The agent will not always load a skill on its own. Call a critical skill by name inside the command.

**You do not have to start from zero.** Ready-made skill sets exist for many jobs. grill-me is a good starting point: before the agent starts, it asks you questions and the two of you sharpen the scope together. Installing it, and the other ready-made packages, is covered in Appendix C. Take a look at every skill you install: a skill written by someone else can conflict with your rules, and every skill adds load to the agent's desk. Delete the ones you do not use.

**Task.** Turn a request you repeated three times in your task into a command, and a topic you want to keep consistent into a skill. Run grill-me once before you move on to the next step of your task.

**Completion criteria:**

- [ ] You have a command; it is called by name, takes an argument, and the agent cannot start it on its own.
- [ ] You have a skill, and it was loaded at least once, either on its own or through the command.
- [ ] You wrote in your `NOTES.md` file at least one question grill-me asked that you had not thought of.

**Budget note:** This level can also be done with OpenCode and free models.

## Level 3 · A team of specialists and context management

At this level you learn to work with the fact that the context, the agent's desk, is limited: splitting work among specialists and keeping the desk clean. Anthropic's guide also names this as the starting point of all good practice: as the context fills up, the agent's performance drops. On free models with a 200k context and a request limit, this is not a luxury but a necessity.

**Subagent: a specialist with its own desk.** The main session works like an orchestrator and hands part of the work to a specialist. The specialist works on an empty desk and reports only the result back to the main session. That way the hundreds of lines it reads do not fill the main session's context. A subagent does not see the main session's context; the main session gives it its starting information. Claude Code already uses its own built-in subagents to explore the codebase; what you do is add specialists specific to your project.

**Your first specialist: a code reviewer.** In Claude Code the `/agents` command guides you step by step; you can also write the file by hand. Narrow the tools the agent may use to fit the job:

```markdown
---
name: reviewer
description: Reviews a saved diff for bugs, edge cases and rule violations. Use after code changes.
tools: Read, Grep, Glob
model: opus
---

Read the diff file you are given. Check it against CLAUDE.md and the related source files.
Return at most 10 findings, most severe first. Never edit files.
```

**Enforce the ban with the tool list, not with an instruction.** Read, Grep and Glob cannot change files. Bash is left out on purpose, because Bash can change files too. That is why the main session writes the diff to a file and the reviewer reads that file. The "Never edit files" line in the instruction is only a reminder. You will see in Level 4 why this distinction, between a request and a check at the door, matters.

Save this file as `.claude/agents/reviewer.md` and add the line `review.diff` to your `.gitignore` file. Then add this step before step 6 of the fix-bug command from Level 2:

```markdown
Run `git add -A && git diff --cached > review.diff`.
Use the reviewer subagent on review.diff and address its findings.
```

Your command no longer manages a single agent but a small team.

**Token economics.** You can choose a separate model for each subagent. The reviewer in the example uses Opus, because review is the last gate where a mistake is caught, and the model's quality shows directly in the result. Subagents that scan the codebase, find files or summarise logs can stay on a cheaper model (for example `model: haiku`). To limit Opus's effect on the bill, run the reviewer once at the end of the work, not after every small change.

**A subagent cleans the main desk, not the total bill.** Every subagent fills its own desk from scratch, so total token use usually goes up. This is not a loss but a trade: you buy a longer and more accurate main session at a somewhat higher total cost. You only find out whether the trade is worth it to you by measuring both together.

**Keep the desk clean.** When a job is done, clear the context too: in Claude Code `/clear` opens a fresh page, and `/compact` summarises the conversation so far to free up room. If a job does not fit into one session, ask the agent to write the remaining work, the decisions made and the files changed into a handover note, and start the new session with that note; the handoff skill in mattpocock/skills does exactly this. When a preparation phase such as analysis or design ends, save its output to a file and move to implementation in a new session.

**Task.** Add at least one custom subagent to the command you wrote in Level 2. Have the same job done once with the subagent and once without it. Compare two things separately: the main session's context use (`/context`) and the session's total cost (`/cost`).

**Completion criteria:**

- [ ] You have at least one custom subagent, and the tools it may use are narrowed to its job.
- [ ] Your command calls this subagent at a specific step.
- [ ] You carried a job over to a new session with a handover note.
- [ ] You wrote in your `NOTES.md` file the difference in main session context and in total cost.

**Budget note:** Use the paid account for the main agent, for steps that need heavy thinking and for review. Subagents that research and scan can stay on a cheaper model, or on a free model in OpenCode.

## Level 4 · Quality control and outside systems

At this level you decide what the agent may do on its own, put automatic checks at the door and connect the agent to outside systems. A ban written in the rules file is only a request; a check at the door is not left to the agent's initiative.

**Designing autonomy.** For every action the agent can take, pick one of three options: May the agent go ahead and keep you informed, should it wait for your approval, or must it never do this at all? Claude Code's permission system matches these three options one to one: `allow`, `ask` and `deny`.

| Behaviour | Example | Claude Code permission |
| --- | --- | --- |
| Informs you and carries on | Writing a scope block, running tests, reading files | allow |
| Stops and waits for approval | git push, updating a Jira issue, applying a migration to production, work that needs a VPN | ask |
| Never allowed | Reading .env, accessing secrets | deny + hook |

Permissions are defined in the project's `.claude/settings.json` file. If you add this file to git, the same limits apply to the whole team.

**Hook: quality control at the door.** A hook is a command that runs on its own when a certain event happens. The settings below ask for approval before `git push` and guard .env files through two gates:

```json
{
  "permissions": {
    "ask": ["Bash(git push *)"],
    "deny": ["Read(**/.env)", "Read(**/.env.*)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-env.sh" }
        ]
      }
    ]
  }
}
```

```bash
#!/bin/bash
# Claude Code sends the tool call as JSON on stdin.
# Blocks Bash commands that mention a .env file (.env, .env.local, config/.env).
if ! command -v jq >/dev/null 2>&1; then
  echo "jq is not installed, so the .env guard cannot run." >&2
  exit 2  # fail closed: without jq, block instead of allowing
fi
cmd=$(jq -r '.tool_input.command // empty')
if echo "$cmd" | grep -qE '(^|[^[:alnum:]_])\.env($|[^[:alnum:]_])'; then
  echo "Access to .env files is blocked." >&2
  exit 2  # exit code 2 blocks the call and shows the message to Claude
fi
exit 0
```

Save the script as `.claude/hooks/block-env.sh` and make it executable with `chmod +x`.

**Why two gates?** The deny rule for `Read` stops Claude Code's own file reading tool. But the agent may try to read the same file through Bash with a command such as `cat .env`; the hook closes that second path. The form `Read(**/.env)` matches the file in any folder. These rules also block `.env.example`; write the variable names the agent needs to know into `CLAUDE.md`. Like every filter that looks for a word, this hook is not perfect; the strongest protection is Claude Code's sandbox mode, or keeping secrets off the machine the agent runs on altogether.

**Adapt it to your own project.** The same method lets you build checks that enforce commit message rules, run a linter after every edit or update the version number when a PR is opened. If your project has a marker that reliably tells production commands apart (a specific deploy script or connection name), you can stop those commands the same way or make them wait for approval. The marker must be specific to your project and unambiguous; a filter that looks for a generic word like "prod" also catches commands that contain "product" or "reproduce". You do not need to know scripting to write these: describe to the agent what you want, have it write the check and test it.

**Tests are the agent's guardrail.** An agent that cannot see how its code behaves moves forward blind. Type checks, automated tests and browser access let the agent see its own mistakes. The tdd skill steers the agent to write a failing test first, then fix the code until the test passes. It is the permanent form of the "reproduce the bug first" step you use when fixing bugs.

**MCP: a line to the outside world.** MCP connects the agent to outside systems such as Jira, a browser or documentation sources. Two good candidates to start with: Playwright MCP, which opens the interface in a real browser and verifies it by clicking through it, and Context7, which fetches current documentation for libraries. In Claude Code you add both with the commands below; if you add `--scope project`, the setting is written to the `.mcp.json` file and shared with the team:

```bash
claude mcp add playwright -- npx -y @playwright/mcp@latest
claude mcp add --transport http context7 https://mcp.context7.com/mcp
```

Every MCP adds its own tool list to the agent's desk; some can fill the context on their own. Turn on only the ones you need.

**Task.** Adapt the permissions and the hook above to your own project. Then ask the agent, on purpose, to read the .env file: once directly, and once by saying "read it with cat through Bash". Finally, add a verification step to the fix-bug command: it should verify interface bugs with Playwright and other bugs with tests.

**Completion criteria:**

- [ ] The agent's attempt to read the .env file was blocked on both paths.
- [ ] The agent asks for your approval before it pushes.
- [ ] The verification step caught at least one of the agent's own mistakes.
- [ ] At least one MCP is connected; the ones you do not need are off.

**Budget note:** Browser verification uses a lot of tokens, because it carries screenshots and page content. Run this step once at the end of the work, not after every change.

## Level 5 · An end-to-end workflow

At this level all the parts you have built come together: a single command carries a job from start to finish, and you make decisions only at the critical points. Below is a fix-bug flow built with Claude Code in a real project. It is not a template to copy; it is an example that shows how each of its steps rests on a part you learned in an earlier level.

| Step | What it does | Builds on level |
| --- | --- | --- |
| 0. Classifies the input | Checks whether the input is a Jira ID or free text, and picks the path accordingly. | 2 · Command |
| 1a. Reads the Jira issue | Reads the issue through the Atlassian MCP, or through the REST API when that is not possible. Stops if the issue is not a bug. Uses a script that never exposes the API key. | 4 · MCP and secret protection |
| 1b. Clarifies free text | Asks meaningful questions with grill-me and catches edge cases that were missed. | 2 · Ready-made skill |
| 2. Confirms the scope | Writes the five-line scope block; carries on if the job is small or medium, waits for approval if it is large. | 1 · Rules file |
| 3. Prepares git | Stashes uncommitted changes and creates a new branch. | 0 · Git discipline |
| 4. Reproduces the bug, finds the root cause | Runs a debug subagent dedicated to this job. | 3 · Subagent |
| 5. Makes the fix | Applies a small fix directly; if the job is large, it starts the intake flow and becomes an orchestrator. | 3 · Orchestration |
| 6. Prepares the migration | Writes the migration if needed, applies it only to the development environment and decides whether it should run before or after deployment. Stops if there is no VPN connection. | 4 · Autonomy limits |
| 7. Verifies | Verifies with a method that fits the type of bug; uses the browser for interface bugs. | 4 · MCP and tests |
| 8. Reviews the code | Asks with a separate pair of eyes: "The bug is fixed, but is the code good?" | 3 · Reviewer subagent |
| 9. Opens a PR | Makes the last commits and opens a PR; a hook updates the version number based on the commit prefixes. | 4 · Hook |
| 10. Applies the migration after deployment | Checks that the deployment finished, asks for approval, and applies the pending migration once approved. | 4 · ask permission |
| 11. Reports | Reports the root cause, the fix, the changed files and what was left out of scope. | 2 · Command output |
| 12. Updates the Jira issue | Asks for approval; then comments on the issue, moves its status forward and assigns it to the tester who reported it. | 4 · ask permission |

As you can see, there is no magic in any step of the flow. Each one appeared over time, as a mistake or a repetition was added to the harness as a new item.

**The rest of the example: intake and parallel waves.** The intake command takes a requirement that arrives as free text. It asks questions first, then writes the analysis as a spec file. It prepares the design as a single HTML file and puts it up for review; once the design is approved, it writes the stories and adds them to the roadmap. When several stories come out of it, they are split into waves of at most three stories, and each story is built in parallel in its own git worktree. A PR is opened for the first story that finishes; the others rebase and resolve their conflicts with the help of a skill. That way a sprint's worth of work can be finished, consistently, in a day or two.

**Task.** Write a command that runs end to end for your task. The command should take the input, confirm the scope, do the work, verify the result, review the code and report; and it should wait for your approval at least once. Then give the command to a teammate and ask them to use it without any explanation. The real test of a harness is whether someone other than you can do work of the same quality with it.

**Completion criteria:**

- [ ] Your command has at least six stages and waits for approval at least once.
- [ ] A teammate could use your command without any explanation.
- [ ] Your `NOTES.md` file has short notes for every level.
- [ ] If you like, you showed your work to your team or a friend in five minutes.

## A path for non-developers

None of the concepts in this guide are specific to code. Onboarding, written procedures, skills and quality control work just as well for a report, a spreadsheet or running an event. The only thing that changes is where you work: a chat interface, a browser and Power Automate instead of a terminal. The confidential data rule is the same for you: when you work with company data, use only the tools your company has approved.

**Pick your work first: the four-question test.** If a job gets a "yes" to all four questions below, AI can most likely do it in much less time:

1. **Does it repeat?** You describe a weekly job once, then use the description every time.
2. **Are its input and output clear?** Can you say "I have meeting notes, and at the end there should be Jira stories"?
3. **Is it about text, tables, images or code?** AI is strongest at reading, writing, summarising, converting and comparing.
4. **Can you check the result?** This is the most important question. AI can make mistakes, so pick work where you can look at the output and say "Is this right?".

**Your levels:**

| Step | What you do | Equivalent on the developer path |
| --- | --- | --- |
| Onboarding | You open a project in your chat tool and write your standing instructions: who you are, what format your outputs should have and what must not be touched. Add the scope block here too. | Level 1 |
| Skills | You upload your "this is how we prepare reports here" knowledge as a skill; Claude's chat interface lets you upload skills without writing code. grill-me is also designed for non-code work. | Level 2 |
| Browser agent | You describe the job to an extension such as Claude in Chrome. The extension first shows you the content for approval, then builds the form, the board or the flow for you. | Levels 3–4 |
| Lasting automation | You build a recurring flow in Power Automate; for example flows triggered when an email arrives, a file is uploaded or a form is filled in. | Level 5 |

**A real example: a team's work board.** For one team, an anonymous form, a Planner board and the Power Automate flow that connects them were built entirely by a browser agent; nobody typed into a single field by hand. None of these three Microsoft tools had an MCP or a usable API, so the agent used the screen the way a person would. Not everything worked on the first try: where the agent got stuck it was given directions, and it corrected its own mistakes. The AI did the work; a person still steered and checked it.

**One-off or recurring?** For a one-off job, describing it to an agent and letting it do the work is enough. If the same job keeps coming back, either make it permanent with a tool such as Power Automate or turn its description into a skill.

**Do not shy away from the terminal.** If at some point the interface starts to hold you back, you can move to the terminal. It is not as hard as people think: you ask the model what to type, and it guides you step by step. The easiest way to make this move is to share the same task with a developer.

## How to learn

The best way to learn this is to build the harness together with the agent and to make learning a deliberate goal. If you focus only on finishing the work, you get faster but you do not learn; a controlled experiment by Anthropic points the same way.

**Do not fix it, have it fixed.** The harness this guide is based on was built by chatting with an agent, following its suggestions and having it fix its own mistakes; almost no other training material was used. When the agent makes a mistake and you fix the code yourself, you close only that one mistake. When you have the agent fix it and ask "What should change so this does not happen again?", you grow your harness.

**Hand over the work, but keep understanding it.** In a controlled experiment Anthropic published in January 2026, developers who learned a new library with AI support scored lower on a comprehension test. What made the difference was how they used the AI: participants who asked the AI for explanations, asked follow-up questions and asked conceptual questions kept their learning. In practice this means: after every diff, ask the agent "Why did you do it this way, and how else could it be done?". The teach skill in mattpocock/skills and the learning modes of the tools help with this too.

**Trust measurement, not your feelings.** In a 2025 study by METR, experienced developers who used AI on their own projects finished their work 19 percent slower on average; and even after the work was done, they believed they had worked 20 percent faster. The tools have improved a lot since then, but the lesson still holds. Before you start, estimate "how many minutes a month will this save me?"; when you finish, write the real time in your `NOTES.md` file and compare the two.

**Other methods:**

- **Move in small steps and get feedback often.** Do not give the agent a large job; split the work into pieces you can describe in one sentence and check the result after each piece.
- **Work in pairs.** When a developer and a teammate who knows the work take on the same task, both learn faster: one teaches the tool, the other teaches the work.
- **Write short notes.** The two or three lines you write in your `NOTES.md` file reinforce what you learned and guide the next person.
- **Do not stay silent when you get stuck.** Ask the coach, ask a teammate, or report the gap in the guide with an issue.

## Common traps

The most expensive trap is trying to perfect the harness before using it on real work. The harness grows out of the work: every rule comes from a mistake, every command from a repetition.

- **Hoarding parts you do not use.** Agents, skills and MCPs you once tried and then shelved quietly fill the agent's desk. Clean up once a month.
- **Bloating the rules file.** If you write everything into a file that is read in every session, the agent starts to miss the rules that matter. Instructions for rare jobs belong in skills.
- **Committing code you do not understand.** If you cannot explain the diff to someone else, the code is not yours yet.
- **Trusting "the tests passed".** Ask the agent to show the test output, or run the command yourself.
- **Doing everything in one session.** As the context fills up, output quality drops; close the session of a finished job.
- **Mistaking feeling fast for being fast.** Do not estimate time, measure it.
- **Writing the harness in your own language.** In files that are read again at every step, the extra token cost of non-English text multiplies; on a per-token account it comes straight out of the budget. Chat in your own language if you like, but write the harness in English.
- **Moving confidential data to a personal account.** This is the one rule that never bends.

## Appendix A · Tool equivalents

This table gives the OpenCode and GitHub Copilot equivalent of every Claude Code example in the levels. You can move the harness you built in one tool to another with small name changes.

| What | Claude Code | OpenCode | GitHub Copilot | Level |
| --- | --- | --- | --- | --- |
| Plan mode | Shift+Tab (until plan mode shows in the status bar) | Tab (switches between the plan and build agents) | Plan in the mode picker of the chat panel; if there is no such option, say "Write only a plan first, do not change the code" | 0 |
| Project rules file | `CLAUDE.md` | `AGENTS.md` (falls back to `CLAUDE.md`) | `.github/copilot-instructions.md` (`AGENTS.md` is read too); folder-specific `.github/instructions/*.instructions.md` | 1 |
| Global rules file | `~/.claude/CLAUDE.md`; to split it up, `~/.claude/rules/` | `~/.config/opencode/AGENTS.md` | In Copilot CLI, `~/.copilot/copilot-instructions.md`; personal instruction settings in VS Code and on GitHub | 1 |
| Rules file draft | `/init` | `/init` | Ask the agent to scan the project and write a draft | 1 |
| Command | `.claude/skills/<name>/SKILL.md` + `disable-model-invocation: true` (old `.claude/commands/` still works) | `.opencode/commands/<name>.md`; `$ARGUMENTS` works | Prompt file: `.github/prompts/<name>.prompt.md`, `/<name>` in chat | 2 |
| Skill | `.claude/skills/<name>/SKILL.md` | `.opencode/skills/` (`.claude/skills/` is read too) | `.github/skills/` (`.claude/skills/` is read too) | 2 |
| Subagent | `.claude/agents/<name>.md` | `.opencode/agents/<name>.md`; with `mode: subagent` and `permission: edit: deny` | A custom agent under `.github/agents/`; tool restrictions in the file | 3 |
| Built-in subagents | Built-in research subagents | `@explore`, `@general`, `@scout` | Depends on the tool version | 3 |
| Model per agent | The `model:` field | A model per agent; turn limit with `steps` | Model choice per agent | 3 |
| Permissions | `permissions` in `.claude/settings.json` | `permission` in `opencode.json` (allow, ask, deny) | Tool approval settings in VS Code and Copilot CLI | 4 |
| Hook | `hooks` in `settings.json` | Plugin (for example `tool.execute.before`); a ready-made .env guard example is in the OpenCode documentation | `.github/hooks/*.json` | 4 |
| MCP | `claude mcp add` or `.mcp.json` | `mcp` in `opencode.json` | `.vscode/mcp.json` in VS Code | 4 |
| Installing ready-made skills | `claude plugin install` | `npx skills add <repo> -a opencode` | `copilot plugin install` or `npx skills add <repo>` | 2 |
| Memory | Depends on the tool version | Depends on the tool version | Depends on the plan and version | Not used |

Watch the word "plugin" in the table: a plugin in OpenCode is not the same thing as a plugin in Claude Code. Appendix C explains the difference.

## Appendix B · Tools, installation and budget (October 2026)

The facts in this appendix change quickly; they are valid as of October 2026. If you see a stale line, open an issue; only this appendix is updated.

| Option | Good for | Watch out for |
| --- | --- | --- |
| OpenCode + free or cheap models (for example DeepSeek V4 Flash with a 200k context) | Learning, experimenting, Levels 0–3 | Free models have a request limit. That limit is exactly what teaches you to build an efficient harness. |
| Your company's AI gateway or corporate accounts (if any) | Work involving company data, customer code or confidential information | Your company decides which models and tools are available. |
| A Claude subscription or a token-based Claude API account + Claude Code | Real work, steps that need heavy thinking, the Claude Code examples in Levels 2–5 | On a token-based account tokens run out fast; do not use this account for trial and error. |
| GitHub Copilot Free / Pro (10 dollars a month) | Agent mode in the IDE or in Copilot CLI | Since 1 June 2026 it runs on credits, and agent mode spends far more credits than chat. Check your spending limit ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)). |
| A Google Workspace account (price varies by country, a domain is required) | Chat with Gemini, NotebookLM, agentic work in Antigravity with Gemini 3.8 Flash; 2 TB of storage on top | Antigravity has a weekly usage limit. It is a personal account, so no company data goes into it. |
| The free plans of Claude, Gemini and ChatGPT | Non-developers, chat-based experiments | Not enough for real development work. |

**Installation:**

| Tool | Installation |
| --- | --- |
| OpenCode | `npm install -g opencode-ai`; then set up the model provider you will use |
| Claude Code | Use the current command from the [official install page](https://docs.claude.com/en/docs/claude-code/overview); then sign in with your Claude account or an API key |
| GitHub Copilot | The Copilot extension in VS Code, or Copilot CLI |

## Appendix C · Ready-made skills and plugins

Most of the problems you run into, others have run into before you and shared a solution. Installing a ready-made skill or plugin saves both time and tokens.

**The word "plugin" has two different meanings.**

- **A plugin in Claude Code** (and in the same sense in Codex and Copilot CLI) is a package that distributes skills, commands, agents, hooks and MCP definitions together. You install it from a marketplace with a command such as `/plugin install`.
- **A plugin in OpenCode** is a JavaScript or TypeScript module that hooks into events. It is what you use instead of a hook in Level 4.

So you cannot install a Claude Code plugin into OpenCode directly. To take the skills inside it, there are usually two ways: use the `npx skills add <repo> -a opencode` command, or put the skills in the `.claude/skills/` folder. OpenCode and GitHub Copilot read this folder too. Some projects, such as Superpowers and Ponytail, also offer their own plugins for OpenCode. Before you follow install instructions, check which tool they were written for.

**Take a short look before you install.** A plugin can contain hooks and scripts besides skills, which means it can run commands on your computer once installed. This is not a reason for fear but a reason for a habit: glance at what the package contains, and prefer well-known sources.

| Package | What it does | When it helps |
| --- | --- | --- |
| anthropics/skills · skill-creator | A "skill that writes skills": teaches you to write a skill, improve an existing one and measure its performance | When you write your first skill (Level 2) |
| anthropics/skills · frontend-design | Saves interfaces from the "every AI page looks alike" look; makes you take deliberate design decisions on typography, colour and layout | When you build an interface |
| anthropics/skills · webapp-testing, mcp-builder, docx, pptx, xlsx, pdf | Testing a web app in a browser, writing your own MCP server and producing office files | Level 4 and beyond |
| anthropics/claude-plugins-official · playground | Lets you explore a topic with an interactive HTML page: controls on one side, a live preview on the other, a copyable prompt below | For design and architecture decisions that are hard to describe in text |
| mattpocock/skills | Small, adaptable skills such as grill-me, tdd, diagnosing-bugs, handoff, teach and retro. In Claude Code: `claude plugin install mattpocock-skills@claude-plugins-official` | Every day from Level 2 on |
| obra/superpowers | Disciplined workflows for planning, debugging and testing | Levels 2–3 |
| Ponytail | Steers the agent to use existing code, the standard library and the platform's built-in features before writing new code; marks every shortcut it takes with a comment in the code. | When you deal with an agent that writes more code than needed |
| i-have-adhd | Makes the agent's answers short and easy to scan, with the result first. | When you get lost in long explanations |
| Caveman | Saves tokens by compressing rules files and agent-to-agent text. | Details in Appendix D |

**Do not install them all at once.** Every package adds load to the agent's desk, and some can clash with each other; for example i-have-adhd and Caveman both change the shape of answers. Install what you need, use it for a while, and remove it if it does not help.

## Appendix D · Advanced tips

This appendix is for those who have left the first levels behind and want to refine their harness. Most of the ideas here rest on one question: Who is talking to whom? When the reader of a text is a model, compression saves tokens; when the reader is a person, compression loses meaning.

| Direction | Example | The right approach |
| --- | --- | --- |
| Rules files and skills | CLAUDE.md, AGENTS.md, skill descriptions | Can be compressed. Models understand compressed text, and because these files are read again at every step, the gain multiplies. Keep a readable source version for your teammates. |
| Agent to agent | Subagent reports, handover notes, logs and test output | Can be compressed; the reader is again an agent. |
| Person to agent | The prompts you type in chat | Write clearly and completely; no need to compress. |
| Agent to person | Reports, explanations, scope blocks, warnings | **Do not compress.** Readability comes first: the result first, short sentences. i-have-adhd and the ASD-STE100 rules help here. |

**Use Caveman in the right place.** Caveman saves a lot in three places. The `/caveman-compress` command shrinks files read in every session, such as `CLAUDE.md`, and keeps a backup. It shortens the reports and handover notes agents send each other. It also compresses the logs, JSON and test output the agent reads.

**The one problem is the answers the agent sends back to you.** If you turn on Caveman's answer mode in the main session, the agent also answers you in compressed language. Scope blocks, reports and warnings become hard to read, and a warning about an irreversible action can be missed. So use answer compression in subagents and handover notes, not in the text the main session writes to you.

**Two more warnings about Caveman.** Short answers save money where you pay per token; on a model limited by the number of requests, shorter answers do not save any requests. Also, Caveman's command line tool sends usage statistics by default, and when the "Auto" feature is on, requests go through Caveman's own cloud service. For company work, use only the skill (`npx skills add JuliusBrussee/caveman -g`), or turn off telemetry and Auto.

**Write the rules for human-facing communication into the rules file.** If you want everything the agent writes to you to be readable, do not leave this to a one-off skill call. Running a skill such as i-have-adhd at the start of a session works, but some users report that its effect fades after a few turns. For a lasting effect, shorten the rules and put them in a "Communication" section of your rules file. ASD-STE100 is a good framework for this: this controlled English standard, developed for aircraft maintenance manuals, asks for short sentences, the active voice and a single term for each concept. Caveman's own rules are based on this standard too.

```markdown
## Communication

- Lead with the result. Then give the next step.
- Write short sentences in the active voice. One idea per sentence.
- Use one term for one thing. Do not switch between synonyms.
- Never drop "not", "never" or "only". Keep numbers and units exact.
- Use full sentences for warnings and irreversible actions.
```

**Steer the agent to write less code.** Agents often write more code than needed. Ponytail steers the agent to use existing code, the standard library and the platform's built-in features before writing anything new, and marks every shortcut it takes with a comment in the code. Less code means both less review and less maintenance.

**Make decisions with interactive pages.** Some decisions are hard to describe in text: the layout of an interface, a colour palette or an architecture diagram. Anthropic's playground skill brings controls, a live preview and a copyable prompt together on a single HTML page for such cases. You play with the controls and see the result, then hand the resulting prompt back to the agent. The "prepare the design as HTML and put it up for review" step in the intake flow rests on the same idea.

**Have the agent audit your harness.** When you finish a session, run the retro skill from mattpocock/skills; it lists what can be improved in your harness, in order of importance. Anthropic's official plugin repository also has skills that audit `CLAUDE.md` files and suggest automations that fit your project.

## Appendix E · Resources

If you need more information at some level, you can start here; every resource on the list is free.

| Resource | What for | Level |
| --- | --- | --- |
| [Claude Code documentation](https://docs.claude.com/en/docs/claude-code/overview) and its best practices guide | The explore, plan, code, commit loop and writing a good rules file. Worth reading whatever tool you use. | 0–1 |
| OpenCode documentation | Installation, provider settings and the rules file | 0–1 |
| GitHub Copilot customization cheat sheet | Rules files, prompt files, custom agents, skills and hooks in Copilot | 0–4 |
| OpenCode skills | The structure of a skill file in OpenCode, where it goes, and permissions | 2 |
| anthropics/skills | skill-creator, frontend-design and the other official skills | 2 and beyond |
| mattpocock/skills | grill-me, tdd, diagnosing-bugs, handoff, teach, retro | 2–4 |
| obra/superpowers | Ready-made workflows for planning, debugging and testing | 2–3 |
| OpenCode agents | Subagents, the permission system, model choice per agent and the steps limit in OpenCode | 3–4 |
| OpenCode plugins | The hook equivalent in OpenCode: automatic checks tied to events | 4 |
| OpenCode MCP servers | Connecting MCPs and turning them on and off per agent | 4 |
| Ponytail | Getting less and simpler code written | Appendix D |
| i-have-adhd | Short, scannable answers with the result first | Appendix D |
| Caveman | Saving tokens by compressing rules files and agent-to-agent text | Appendix D |
| ASD-STE100 | A controlled English standard for the text an agent writes to people | Appendix D |
| playground | Making decisions with interactive HTML pages | Appendix D |
| Anthropic: AI and skill development | Keeping your learning while you work with AI | All levels |
| A summary of the METR study (The Decoder) | The gap between perceived speed and measured speed | All levels |
| [Tokens with Meaning (2025)](https://arxiv.org/html/2508.14292v2) | Why some languages, such as Turkish, are split into more tokens | Before you start |
| [GitHub: Copilot credit system](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/) | Copilot's credit-based pricing | Appendix B |

This guide is a living document, like a harness. If you see missing, wrong or outdated information, open an issue or send the fix as a pull request.
