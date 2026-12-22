---
title: "Matt Pocock's AI Coding Workflow: You Plan, the Agent Codes While You're Away from the Keyboard"
seoTitle: "Matt Pocock's AI Coding Workflow: HITL, AFK, Tracer Bullets"
slug: matt-pocock-ai-coding-workflow
description: "Grill to align, slice tickets vertically, let an AFK loop work one ticket at a time, then review in a fresh context. How to apply it with Claude Code."
keywords: "Matt Pocock, mattpocock skills, grill-me, to-tickets, tracer bullet, AFK agent, HITL, Ralph loop, Sandcastle, Claude Code, TDD"
tags: "Claude Code, AI Agent, Workflow, TDD, Skill, AI"
date: 2026-12-06
hidden: true
---

# Matt Pocock's AI Coding Workflow: You Plan, the Agent Codes While You're Away from the Keyboard

A lot of people use Claude Code by sitting next to it: type a request, wait, read, type again. However fast the agent writes code, the whole process still moves at the speed you review it. Matt Pocock (author of Total TypeScript, now running the AI Hero courses) splits the work differently: the parts that need a person get done carefully while you're at your desk, and the parts that don't are left to the agent, even after you've gone to bed.

He walks through the approach in the workshop [Full Walkthrough: Workflow for AI Coding](https://www.youtube.com/watch?v=-QFHIoCo-Ko), posted on the AI Engineer channel on April 24, 2026, with about 2.23 million views when I checked on December 6, 2026. The skills it uses live in the [`mattpocock/skills`](https://github.com/mattpocock/skills) repository (MIT license, about 340,000 stars), and the library for running agents in parallel is [Sandcastle](https://github.com/mattpocock/sandcastle) (about 9,400 stars).

## Two kinds of work: with a human and without

In the workshop material on AI Hero, every task gets one of two labels. HITL (human-in-the-loop) work needs a person: clarifying requirements, making design calls, approving results. AFK (away from keyboard) work is what an agent can do alone if the input is clear and it has tools to check itself: write code for an agreed ticket, run tests, fix until they pass, commit.

The workflow has four steps. Steps one and two are HITL, step three is AFK, and step four is HITL again. Most of the human effort goes into the first two, because the clearer the tickets, the less the AFK part needs fixing.

## Step 1: let the agent ask until you both mean the same thing

The [skills README](https://github.com/mattpocock/skills#1-the-agent-didnt-do-what-i-want) names the most common failure: the agent builds something other than what you wanted, the same way it happens between people. The fix is a "grilling" session: the agent asks you about each open branch of the design, one question at a time, with its own recommended answer, and looks things up in the code itself when it can. The skill for this is `/grill-me`, or `/grill-with-docs` if you also want the agent to record project terms in `GLOSSARY.md` and hard decisions in ADRs.

The session pays off most on the questions you hadn't thought of. Take a feature like "customers can download a PDF invoice for an order". The agent might ask: for a partially refunded order, which amount goes on the invoice? If the customer changes their address after buying, does the invoice use the old or the new one? If they download it again, does the invoice number stay the same? Any question nobody asks becomes a guess.

After the session, `/to-spec` turns the conversation into a spec and publishes it to your issue tracker. The README describes it as no further interview, just a synthesis of what you already discussed. So the quality lives in the conversation. The spec is a summary for the next agent to read, and anything vague in it is usually something the session skipped.

## Step 2: slice tickets vertically

Left to split the work itself, an agent tends to go layer by layer: finish the database schema, then the API, then the UI, and only the last ticket lets you run the whole flow. If the bug is where the layers meet, you find it as late as possible.

The [`/to-tickets`](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) skill insists on vertical slices, called tracer bullets: each ticket cuts through every layer (schema, API, UI, tests) for a small part of the feature, is demoable or verifiable once done, and is small enough to fit in a fresh context window. For the invoice feature, the two approaches look like this:

| Sliced by layer | Sliced vertically |
|---|---|
| 1. Add an `invoices` table | 1. An "Export invoice" button downloads a PDF with just the order id and total (table, API, button, test) |
| 2. Write the invoice API | 2. The PDF lists every line item and tax |
| 3. Write the PDF rendering service | 3. Partially refunded orders show the post-refund amount |
| 4. Add a button to the order page | 4. Re-exporting keeps the same invoice number |

In the right column, finishing ticket 1 means you can already click the button and open the file. Each ticket states which tickets block it. A ticket with no blockers can start right away, so the agent always knows what's ready.

The skill also names an exception: renaming a column or retyping a type used across the codebase can't be sliced vertically, because one edit breaks thousands of call sites. Use expand-contract instead: add the new form next to the old one, migrate call sites in batches with one ticket per batch, and delete the old form last.

## Step 3: the AFK loop

The unattended part is based on the Ralph technique: run the agent in a loop, one ticket per iteration. [Running Your AFK Agent](https://www.aihero.dev/running-your-afk-agent-a9l1u) on AI Hero describes the workshop's `once.sh` script: it reads the open tickets in `issues/`, reads the last 5 commits to see what's done, loads the prompt and hands everything to Claude with permission to edit files. The prompt sets the priority order: bug fixes first, then infrastructure like tests and types, then tracer bullets, then polish and refactors. Each run handles one ticket, uses the `/tdd` skill to write a failing test first and then make it pass, runs tests and typecheck, commits, and moves the ticket to `issues/done/` or leaves notes on what's unfinished.

Tests and types come before features because they're how the agent finds out it's wrong. Without them, an agent can run all night with nothing telling it about its mistakes.

A minimal version for Claude Code looks like this. I wrote it as an illustration and haven't run it:

```bash
#!/usr/bin/env bash
# afk.sh: run up to N iterations, one ticket per iteration
set -euo pipefail
MAX=${1:-5}

for i in $(seq 1 "$MAX"); do
  # issues/*.md skips the issues/done/ subfolder
  issues=$(cat issues/*.md 2>/dev/null || true)
  if [ -z "$issues" ]; then echo "No tickets left"; exit 0; fi
  commits=$(git log -n 5 --format='%h %s%n%b')

  # -p runs non-interactively: anything not in --allowedTools is denied,
  # so list exactly the commands the agent needs (tests, typecheck, git)
  claude -p "$(cat afk/prompt.md)

## Open tickets
$issues

## Last 5 commits
$commits" \
    --permission-mode acceptEdits \
    --allowedTools "Bash(npm run test:*)" "Bash(npm run typecheck)" \
                   "Bash(git add:*)" "Bash(git commit:*)" "Bash(git mv:*)"
done
```

Running unattended means the agent edits files and runs commands on your machine with nobody approving them. According to the [setup page](https://www.aihero.dev/getting-started-m2c6l), the workshop's AFK version runs inside Docker Sandboxes. Sandcastle does this at a larger scale: each agent runs in its own sandbox (the OS's own sandbox, Docker, Podman, or cloud providers like E2B, Modal and Vercel) on its own branch, and the commits get merged back. If you still run directly on your machine, add a layer that stops risky actions, such as [HOL Guard](/ai-for-devs/hol-guard-tuong-lua-cho-ai-agent), and keep real `.env` files out of the repo the agent works in.

## Step 4: review in a fresh context, then click through it yourself

When the agent reports a ticket done, the human part starts again. Passing tests only prove the code matches the tests the agent wrote. Opening the app and clicking through is still the fastest way to find bugs the tests don't touch.

Review in a fresh context, not in the session that wrote the code. That session carries every assumption the agent made while writing, so it tends to read the code by intent rather than by what it actually does. The [`/code-review`](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) skill splits review into two axes run by separate sub-agents: does the code follow the repo's standards, and does it do what the ticket or spec asked.

The consequence is that developers read more code than they write. The more tickets an agent finishes overnight, the more diffs wait for you in the morning, which is another reason small tickets help the reviewer too.

## Skill names have changed since the workshop

The skills repository changes often. Some names from the April workshop differ from the current version:

| In the workshop | Now | What changed |
|---|---|---|
| `/write-a-prd` | `/to-spec` | Writes the spec to your configured tracker (GitHub, GitLab or local files) instead of always `issues/prd.md` |
| `/prd-to-issues` | `/to-tickets` | Tickets record what blocks them; on a real tracker they get the `ready-for-agent` label |
| A hand-written `once.sh` | `/implement`, `/implement-spec` | `/implement-spec` runs parallel sub-agents on ready tickets and finishes with `/code-review` |

Install for Claude Code with one command, then run `/setup-matt-pocock-skills` once per repository to pick an issue tracker (GitHub, GitLab or local files) and where docs go:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

If you already use another skill set like Superpowers, read [Superpowers for Claude Code](/ai-for-devs/superpowers-debugging-claude-code) and [how to choose skills](/ai-for-devs/chon-skill-cho-claude-code) to avoid installing two sets that do the same job.

## When not to leave the agent alone yet

The workflow depends on two things: clear tickets and good feedback loops. If either is missing, stay in HITL mode.

If the repository has no tests or typecheck that run with a single command, the agent has no way to know it's wrong. The first job to give an AFK loop is building that, which matches the priority order in the workshop prompt.

Tickets that touch payments, permissions, data migrations or deleting data should be done with a person present. Mistakes there can't be fixed with another commit.

On a new project without clear conventions, the agent invents its own, possibly a different one each run. Run `/grill-with-docs` a few times to build a glossary before letting the agent work through many tickets in a row. On a Next.js and NestJS stack like [the projects I've worked on](/#experience), conventions for where server actions live, DTOs and module naming are worth settling early.

## Where to start

1. Install the skills and run `/setup-matt-pocock-skills` in your repository, choosing local files for tickets the first time.
2. Pick a small upcoming feature, run `/grill-me` and answer until the agent runs out of questions. Note the ones you'd never thought of.
3. Run `/to-tickets` and check that the first ticket crosses every layer and can be demoed.
4. Let the agent do the first ticket while you watch. Only when it picks the right ticket, writes sensible tests and commits cleanly should you let it continue without you.
5. The next morning, review each commit in a fresh session and click through the feature yourself before merging.
