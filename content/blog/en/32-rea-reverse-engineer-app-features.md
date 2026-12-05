---
title: "REA: Let Your AI Agent Take Apart an App to See How a Feature Works, No Source Code Needed"
seoTitle: "REA: Reverse Engineer Apps with Your AI Coding Agent"
slug: rea-reverse-engineer-anything-ai-agents
description: "REA connects Claude Code, Codex and Cursor to Ghidra, Hopper and IDA to read apps without source code. Setup, what each app type needs, cost and risks."
keywords: "REA, reverse engineer anything, reverse engineering, AI agent, Claude Code, MCP, Ghidra, Hopper, IDA, Electron"
tags: "Reverse Engineering, Claude Code, MCP, AI Agent, Electron, AI Security, AI"
date: 2026-12-06
---

# REA: Let Your AI Agent Take Apart an App to See How a Feature Works, No Source Code Needed

You use a desktop app and notice it does something well: it keeps drafts while offline and syncs them later, or it shows a preview the moment you drop a file on it. If you want the same feature in your product, you usually have to guess, because the app is closed source. [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) gives your coding agent tools to look inside a built app, find the code behind a feature, and answer with evidence: which function, where it lives, what it calls, and what it is still unsure about.

The `morluto/rea` repository was created in April 2026 under the MIT license. On December 6, 2026 it had about 490,000 stars, fourth when I sorted GitHub repositories by stars. The [`rea-agents`](https://www.npmjs.com/package/rea-agents) npm package is at 7.0.0, with about 288,000 downloads for the week of November 28 to December 4 and 1.38 million over 30 days. Weekly downloads have been falling from over 460,000 in the first week of November, so figures you see elsewhere may differ depending on which week they came from.

## What REA does when your agent calls it

REA runs as a local MCP server, plus a skill that tells the agent how to investigate. If MCP is new to you, [what MCP is and why developers should care](/ai-for-devs/mcp-model-context-protocol-la-gi) covers the background. The [README](https://github.com/morluto/rea#how-rea-works) describes four steps. You ask your agent about an app on your machine. REA opens it with a suitable tool and finds the relevant code. The agent reads the evidence (the code, where it is used, what is still unknown) and can ask follow-up questions. Then the agent explains the feature, or writes and tests a version for your project.

REA does not recover the original source. The [FAQ](https://rea.tools/faq/) points out that compiled apps no longer contain it, so REA returns assembly and pseudocode for native apps, and modules and file locations for JavaScript apps. The agent uses those to write new code that behaves the same way, and you still test that code like any other.

The same tools run from a terminal without an agent:

```bash
npx -y rea-agents@latest analyze-javascript-application /absolute/path/to/app --json
```

## Installing it for Claude Code, Codex or Cursor

You need Node.js 22, 24 or 26 (the [requirements table](https://github.com/morluto/rea/blob/main/docs/reference/supported-targets.md) lists the minimum patch version for each line). Run setup from a folder you trust, outside the project you plan to analyze:

```bash
npx rea-agents setup
```

Setup asks which agent you use, shows its plan before changing anything, backs up your existing configuration, then registers the MCP server and installs the skill. Restart the agent afterwards. The [supported agents list](https://github.com/morluto/rea/blob/main/docs/getting-started/installation.md#supported-agents) includes Claude Code, Claude Desktop, Codex, Cursor, Gemini CLI, Windsurf, Cline, OpenCode, GitHub Copilot CLI and more than a dozen others. Any other agent that supports local MCP servers can be registered by hand.

A few commands worth knowing up front:

```bash
# The agent can't see REA's tools: check one client's registration
npx -y rea-agents@latest doctor --client claude_code --json

# Update: run setup again with the latest release
npx rea-agents@latest setup

# Remove: drops the MCP connection and skill, keeps Hopper, Node.js and saved results
npx -y rea-agents@latest uninstall
```

Installing the REA skill from skills.sh on its own is not enough. The skill is only the instructions; the agent still needs setup to get the MCP server it calls.

## Which apps actually need Ghidra, Hopper or IDA

"You need Hopper, Ghidra or IDA to use REA" is only true for native apps, meaning executables compiled to machine code, such as apps written in C, C++, Swift or Rust. According to the [supported targets table](https://github.com/morluto/rea/blob/main/docs/reference/supported-targets.md), REA reads many other kinds on its own:

| App type | What REA returns | What else you need |
|---|---|---|
| Native (Mach-O, PE, ELF) | Pseudocode, assembly, strings, symbols, calls | Hopper, Ghidra, IDA or Kuna |
| JavaScript, Electron | Modules, imports, source maps, routes, IPC | Just Node.js and npm |
| Websites | Page structure, scripts, network requests | A Chrome-family browser |
| .NET assemblies | Metadata, CIL instructions | Nothing |
| Android APKs | Manifest, classes, decompiled methods | Headless JADX and a JDK |

Many desktop apps developers use every day (Slack, Discord, VS Code, the Notion desktop app) are Electron, so studying them doesn't involve a machine-code decompiler at all.

On cost, "IDA and Hopper are paid" is also incomplete. The FAQ says Ghidra is free, REA works with Hopper's free demo mode (with limits set by its maker), and IDA Free works through a separate plugin. The paid options are IDA Pro and a Hopper license. IDA Free's decompiler runs in Hex-Rays' cloud, so the code you analyze leaves your machine. Hopper runs only on macOS and Linux, and Ghidra on Windows is experimental, so Windows users who want native analysis may want to run Ghidra in a Linux VM.

## Point REA at your own app before you ship it

I think this is the most useful part for anyone shipping a product, because it answers the reverse question: what does someone else see when they open your build? `audit-release-exposure` reads one packaged artifact (a `.app` bundle, an install directory, an ASAR file or a single executable) and reports what it can recover ([Release exposure docs](https://github.com/morluto/rea/blob/main/docs/release-exposure.md)). Some of the checks:

| Check | Flagged when | Severity |
|---|---|---|
| `javascript.source_map_sources` | A shipped source map embeds the full source (`sourcesContent`) | high |
| `text.credential_markers` | A text file contains a provider-prefixed key or a PEM private key header | high |
| `electron.run_as_node` | Electron's `RunAsNode` fuse is still enabled | high |
| `electron.asar_integrity` | ASAR integrity is not enforced | medium |
| `native.debug_companions` | `.pdb`, `.dSYM` or `.map` files ship next to the release | medium |

For the credential check, the report records only the rule id and location, never the matched string. If you build an Electron app, you can put this in CI to block a release that leaks source maps or keys:

```bash
# Exits 3 when a high-severity check is "exposed".
# Exit 1 means the command itself failed; don't read it as "passed".
npx -y rea-agents@latest audit-release-exposure ./dist/mac/MyApp.app --fail_on high --json
```

The report never declares an app secure. Checks that couldn't run are marked `unknown` or `not_assessed` and don't change the exit code, so read both counts in the JSON.

Next.js apps on the web are less exposed to source map leaks, because Next.js doesn't ship browser source maps in production unless you turn on `productionBrowserSourceMaps`. This site is a Next.js app ([the stack I work with](/#skills)) and leaves that option off. The more common leak in Next.js is environment variables prefixed with `NEXT_PUBLIC_`, which are inlined into the bundle sent to the browser.

## Asking your agent for answers you can use

The FAQ suggests giving one specific target and one behavior per request, with an absolute path. A prompt like this gives results that are much easier to check than "analyze this app":

```text
Use REA to analyze /Applications/SomeApp.app/Contents/Resources/app.asar.
Find the code that runs when a user drops an image file onto the window:
which API reads the file, whether the preview is generated in the main
process or the renderer, and which IPC channel carries it. For each
conclusion, give the module and file location. List separately anything
you could not confirm.
```

Once you understand how it works, open a fresh session in your own repository and ask the agent to rebuild it in your project's architecture, with tests for that behavior. Splitting it into two steps keeps the new code in your conventions instead of carrying over the original app's names and structure.

## Where to be careful

The analysis is local; the answers are not. REA doesn't upload your app, but your agent sends your questions and everything it reads to its model provider, so the data policy of Anthropic, OpenAI or whoever you use applies. For internal company apps, ask whoever owns them first.

Reading a file is different from running it. Static analysis of native, JavaScript and .NET programs only reads files. Runtime features (process capture, network capture) start the app with your permissions, so run suspicious files only in a VM or on a separate machine.

Content inside an app can target your agent. Strings, comments and function names all end up in the model's context, and a deliberately crafted file can contain text posing as instructions, much like the web-page prompt injection covered in [AI security and prompt injection](/ai-for-devs/bao-mat-ai-prompt-injection). When analyzing unknown files, don't let the agent run shell commands without asking. A layer like [HOL Guard](/ai-for-devs/hol-guard-tuong-lua-cho-ai-agent) pauses those risky actions for your approval.

Only analyze software you own or are authorized to examine. The project's [DISCLAIMER](https://github.com/morluto/rea/blob/main/DISCLAIMER.md) lists what REA won't help with, including bypassing DRM, license checks or anti-cheat, making game cheats, and copying proprietary code or assets. Reverse engineering law varies by country and by the software's license terms. Understanding how a feature works and writing your own is a different thing from pasting someone else's pseudocode into your product. Commercial tools like IDA Pro and Hopper need valid licenses too; REA ships no keys.

Only get REA from official sources. A repository with this many stars attracts copies. The FAQ says REA ships only through the `morluto/rea` repository, the `rea-agents` npm package and rea.tools, and there is no `.exe` to download.

## Where to start

1. Run `npx rea-agents setup` from a folder outside your project, pick the agent you use, and read the change plan before approving it.
2. Try it first on an Electron app already on your machine, since that needs no native tools. Ask about exactly one behavior and require a file location for every conclusion.
3. If you ship a desktop app, run `audit-release-exposure` on your latest build first.
4. For native apps, start with Ghidra. Choose IDA Free only if you're fine with code going to Hex-Rays' cloud.
5. To remove it, run `npx -y rea-agents@latest uninstall` and restart the agent.
