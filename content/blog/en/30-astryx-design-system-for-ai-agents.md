---
title: "Astryx: Meta's Design System for People and AI Agents, How to Set It Up and Where It Snags"
seoTitle: "Meta's Astryx: a React Design System for AI Agents"
slug: astryx-design-system-for-ai-agents
description: "Astryx is Meta's open-source React design system with a CLI and MCP server for AI agents. Setting it up in Next.js, using it with Tailwind, themes, swizzle and beta limits."
keywords: "Astryx, Meta design system, design system for AI agents, React 19, StyleX, Claude Code UI"
tags: "Design System, Frontend, Claude Code, React, AI"
date: 2026-12-04
cover: /images/blog/30-astryx-design-system-cho-ai-agent-v2.webp
---

# Astryx: Meta's Design System for People and AI Agents, How to Set It Up and Where It Snags

On the night of June 28, 2026, the Astryx team's automated test scored "correctness" at 2 out of 100. The agents asked to build UI had invented imports and prop names that don't exist in the library, and a handful of prompts was enough to drag the whole night down to 77. The team [published that result](https://github.com/meta/astryx/blob/main/apps/docsite/src/content/blog/posts/vibe-tests.md) on its own blog, next to another night that scored 98.

Astryx is built to reduce exactly that kind of mistake. [Astryx](https://astryx.atmeta.com) is a React design system that Meta [open-sourced on June 18, 2026](https://astryx.atmeta.com/blog/introducing-astryx), currently in beta. According to the [README](https://github.com/meta/astryx), it was used inside Meta for eight years, powers more than 13,000 apps, and ships 150+ components and seven themes. The `meta/astryx` repo had about 34,800 stars when I checked on December 4, 2026. The latest npm release is `@astryxdesign/core` 0.7.18, and core, the CLI and the theme packages are all MIT licensed.

What sets it apart from a regular component library is the CLI: docs, page templates and checks are all available from the command line, so an agent can look things up instead of guessing.

## Setting it up in Next.js

Astryx requires React 19 or later and StyleX as a peer dependency. You don't need a build plugin or PostCSS config, because the library ships pre-built CSS.

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
npm install -D @astryxdesign/cli
npx @astryxdesign/cli init
```

Always type the scoped name `@astryxdesign/cli`. The unscoped `astryx` package on npm is unrelated. The official docs warn about this too: running `npx astryx` before the CLI is installed downloads and runs someone else's code.

`init` asks no questions, prints the next steps, and writes Astryx guidance into your project's `AGENTS.md` and `CLAUDE.md`. Then load the CSS in this order in `src/app/globals.css`:

```css
/* this order sets the cascade: reset → components → theme */
@import '@astryxdesign/theme-neutral/fonts.css';
@import '@astryxdesign/core/reset.css';
@import '@astryxdesign/core/astryx.css';
@import '@astryxdesign/theme-neutral/theme.css';
```

Then wrap the app in `Theme`. The snippet below follows the [core package quick start](https://github.com/meta/astryx/blob/main/packages/core/README.md#quick-start) and uses `next/link` so Astryx links go through the Next.js router:

```tsx
// src/app/providers.tsx
'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LinkProvider} from '@astryxdesign/core/Link';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <Theme theme={neutralTheme}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
```

Each component has its own import path, for example `import {Button} from '@astryxdesign/core/Button'`.

## Using it with Tailwind

Astryx authors its styles in StyleX, but you don't have to learn StyleX. You can still override with `className` using Tailwind, CSS Modules or plain CSS.

With Tailwind, the `@layer` declaration must come before the Tailwind imports:

```css
@layer reset, theme, base, astryx-base, astryx-theme, components, utilities;

@import '@astryxdesign/theme-neutral/fonts.css';
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import '@astryxdesign/core/reset.css';
@import '@astryxdesign/core/astryx.css';
@import '@astryxdesign/theme-neutral/theme.css';
@import '@astryxdesign/core/tailwind-theme.css'; /* maps tokens to classes: bg-surface, text-primary... */
@import 'tailwindcss/utilities.css' layer(utilities);
```

Put the `@layer` line below and Astryx's reset outranks Tailwind's utilities with no error at all; your Tailwind classes just stop applying. `tailwind-theme.css` also changes some default classes (`rounded-lg` becomes Astryx's container radius, for example), so in an existing Tailwind app, try it on a separate branch. The imports above use Tailwind v4 syntax.

[The stack behind this site](/#skills) is a good example: `package.json` declares React `^18` (18.3.1 installed) and Tailwind 3.4.17. Using Astryx here would first mean upgrading React to 19 and Tailwind to v4. Each of those is an upgrade project of its own.

## Themes, dark mode and swizzle

The seven themes are neutral, butter, chocolate, matcha, stone, gothic and y2k, each an npm package under `@astryxdesign/theme-*`. Each theme is a set of CSS custom property overrides (`--color-text-primary`, `--spacing-4`, `--radius-container`...), so you can change brand colors and fonts without forking components. For your own theme, use `defineTheme({extends: ...})` on top of an existing one. Dark mode uses `light-dark()` and a `data-theme` attribute on `<html>`. Gothic is dark-only.

According to the docs, each theme package is tied to a specific core release, so upgrade them together. A CSS variable in your app's `:root` that shares a name with an Astryx token (say your app defines its own `--spacing-4`) also changes how Astryx components look.

When you need to change a component deeply, `astryx swizzle <Name>` copies its full source into your project. From then on you own that copy: `upgrade` and library fixes no longer apply to it. So swizzle only the few components that really need it.

## How agents use Astryx

Besides `AGENTS.md` and `CLAUDE.md`, the CLI has commands an agent can run before writing code (see the [docs for AI](https://astryx.atmeta.com/docs/working-with-ai)):

```bash
npx @astryxdesign/cli build "order management page with filters"  # suggests templates, blocks, components
npx @astryxdesign/cli component Table                              # one component's props, variants, examples
npx @astryxdesign/cli doctor --built .                             # checks the setup and the code written
```

Every command supports `--json` for structured output with stable error codes. The README suggests adding an `"astryx"` script to `package.json` so agents call `npm run astryx -- ...` and avoid path errors.

For tools that can't run terminal commands, Astryx has an MCP server, either local via `npx @astryxdesign/cli mcp` or a hosted, docs-only version. In Claude Code:

```bash
claude mcp add --transport http astryx https://astryx.atmeta.com/mcp
```

The docs prefer the CLI over MCP when the agent can run commands, because the CLI reads the version installed in your project while the hosted server always serves the latest release. If you're picking UI skills for Claude Code, the [post on UI UX Pro Max and frontend-design](/ai-for-devs/lam-ui-voi-claude-code-skills) takes a different route: skills teach the agent design principles, while Astryx gives it a documented component set to look up.

## The nightly scorecard

The 77 and 98 from the opening come from "vibe tests". Every night a cron job has agents run the same prompt battery against four setups: Astryx, Astryx with Tailwind, shadcn with Tailwind, and raw HTML. A separate agent scores the results on criteria such as correctness, accessibility and code quality. On July 10, Astryx scored 98 and shadcn with Tailwind 95. On June 28, Astryx fell to 77 and lost to shadcn.

The team also states that across the full history, the shadcn with Tailwind setup wins more nights than Astryx. After each run, another agent reads the failing prompts, looks for recurring failures, and opens pull requests against the docs or CLI.

I find this section more useful than the feature list, because it gives real numbers on agents misusing a library. It also shows that even with good docs, agents still have nights where they invent props, so code an agent writes with Astryx still needs `doctor`, a build, and a read-through like any other code.

## Current limits

- It's a beta on 0.x version numbers. The README recommends installing the CLI at exactly the core version (`npm install -D -E @astryxdesign/cli@<core version>`), and pinning versions in `package.json` is wise.
- React 19 is required. Apps on React 18 have to upgrade first.
- The chart packages `@astryxdesign/charts` and `@astryxdesign/vega` are only published under the `@canary` tag, with no stable release yet. For now, the docs show how to use Astryx color tokens with Recharts, D3 or Vega-Lite.
- Installing individual Astryx blocks into a shadcn project through a registry has been tried, but the blog post and docs page about it are still marked as drafts in the repo.

## Should you try it now?

Astryx fits new projects already on React 19, especially when agents build most of the UI and you want every page to share one component set. Its patterns include data table pages, detail pages and multi-step forms, which suit internal admin tools.

For an app running fine on React 18 or Tailwind 3, I think the upgrade cost outweighs the short-term benefit. If you want to try it, open the [sandbox](https://astryx.atmeta.com/sandbox/) and switch between the seven themes, then create an empty Next.js app, follow the steps above, and ask an agent to build a page whose requirements you already know well. Compare the result with how the agent works in your current project before deciding.
