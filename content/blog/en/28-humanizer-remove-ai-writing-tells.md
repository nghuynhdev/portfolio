---
title: "Humanizer: a Skill That Fixes AI-Sounding Prose Without Changing What It Says"
seoTitle: "Humanizer: Remove AI Writing Tells in Claude Code"
slug: humanizer-remove-ai-writing-tells
description: "Humanizer is an open-source skill that rewrites AI writing tells based on Wikipedia's guide. How to install it, match your voice, and where it falls short."
keywords: "Humanizer skill, AI writing tells, Claude Code skill, Signs of AI writing, AI blog writing"
tags: "Skills, Claude Code, Writing, AI"
date: 2026-12-04
hot: 5
cover: /images/blog/28-humanizer-xoa-giong-van-ai-v2.webp
---

# Humanizer: a Skill That Fixes AI-Sounding Prose Without Changing What It Says

You ask an AI to write this week's release note. Every fact is right, but it still reads wrong: it opens with "We're thrilled to announce", the middle says "it's not just a feature, it's a leap forward", and it ends with a line on its own like "Stay tuned." Readers spot a machine in seconds, and then they start doubting the facts too.

[Humanizer](https://github.com/blader/humanizer) is an open-source skill (MIT licensed) built for this problem. The repo has more than 76,000 GitHub stars (counted on December 4, 2026), and the latest release is 4.0.0. It runs in Claude Code, Codex, Claude.ai and other agents that support the skill format.

## A pattern list taken from Wikipedia

Wikipedia editors clean up a lot of AI-generated articles, and the [WikiProject AI Cleanup](https://en.wikipedia.org/wiki/Wikipedia:WikiProject_AI_Cleanup) group wrote what they learned into the page [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). Humanizer uses that page as its source and condenses it into 26 patterns in six groups: staging instead of stating, rhythm by rule, inflation and borrowed authority, formatting by rule, leftovers from the chat, and re-explaining what the reader already knows.

The README's explanation is short. A language model picks whatever is most likely to come next, so by default it writes for every reader and every subject. A person writes for one reader, so their choices are uneven and specific. Each pattern on the list is a form of that default choice.

The first five get fixed on a single sighting:

1. "Not X but Y" used only to add weight.
2. One-line closers at the end of a paragraph, like "Let that sink in."
3. Sayings that sound deep and carry nothing, like "At its core, what really matters is...".
4. A run-up before the point: "Honestly?", "Here's the thing."
5. Arguing with someone who isn't there: "I'm not saying X, but...".

Some other patterns, such as frequent dashes, passive voice or hyphenated pairs, are marked weak alone. A careful writer may use any of them on purpose, so the skill only acts when other tells show up in the same passage.

## Using it on other languages

All examples in the repo are English, and so is the word list ("delve", "testament", "landscape"). The structural patterns translate easily, though. In Vietnamese, for example:

| Pattern | Common Vietnamese form |
|---|---|
| Not X but Y | "không chỉ... mà còn...", "đây không đơn thuần là..." |
| One-line closer | "Và đó chính là sức mạnh của...", "Hãy cùng chờ xem." |
| Staged run-up | "Thật lòng mà nói,", "Điều thú vị là..." |
| Overused AI words | "mạnh mẽ", "liền mạch", "toàn diện", "hành trình" |
| Inflated significance | "đánh dấu một bước ngoặt", "mở ra chương mới" |
| Chatbot residue | "Câu hỏi rất hay!", "Hy vọng thông tin trên hữu ích với bạn!" |

For non-English text, I'd paste a list like this (or your own) into the request. Models recognize sentence shapes well across languages, but stock words depend on the language, and the skill's list only covers English.

Back to the release note from the opening. The draft:

> 🚀 We're thrilled to introduce **PDF Report Export**! It's not just a feature, it's a leap forward in our journey to optimize your experience. You can now export reports seamlessly, quickly and professionally. Try it today!

Strip patterns 1, 2, 12, 13 and 19 (decorative bold) plus the emoji, and almost nothing is left. At that point the skill should ask instead of filling in: which reports can be exported, is there a row limit, which plans get it. With those details, the rewrite looks like:

> You can now export the revenue and inventory reports to PDF from the Export button above each table. Reports under 5,000 rows download right away; larger ones are emailed as a link.

The numbers in that rewrite are made up for the example. In real use they have to come from you.

## Installation

In Claude Code (version 2.1.142 or newer), run two commands inside a session:

```text
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

On older Claude Code versions, install through the Skills CLI:

```bash
npx skills add blader/humanizer --global --agent claude-code
```

Drop `--global` to install it for the current project only. For Codex, use `--agent codex`. On Claude.ai or Claude Desktop, download the repo as a ZIP (Code, then Download ZIP on GitHub) and upload it as a skill in Settings. Commands can change between versions, so check the [repo's README](https://github.com/blader/humanizer#installation) before running them.

## Usage

Call it directly and paste the text:

```text
/humanizer

[paste the text to fix]
```

Or point it at a file: `Humanize the prose in content/blog/new-post.md`. In file mode the skill reads the whole file first, changes only prose, and leaves code blocks, inline code, commands, paths, YAML frontmatter and link targets alone. For a Markdown blog like this site, that matters: you don't want a style tool changing your `slug` or a line in a code sample. At the end it reports how many sections it reviewed and which ones it couldn't cover.

With pasted text (not a file), you get three parts: the first rewrite, a short list of tells that survived it, and the final version. The middle part is the most useful, because it shows what the model still thinks is off.

To make the rewrite sound like you, add two or three paragraphs you wrote yourself:

```text
/humanizer

Here's a sample of my writing for voice matching:
[2-3 paragraphs of your own writing]

Now humanize this text:
[the AI-written text]
```

The skill follows the sample's sentence length, word choice, punctuation and quirks. If your sample uses a lot of dashes, the rewrite keeps them at about the same rate, even though dashes are normally one of the tells it looks for.

## Version 4.0.0 is allowed to add details

Many introductions to Humanizer say it "never invents anything". That was true for versions 2.9 through 3.x. The [4.0.0 changelog](https://github.com/blader/humanizer/blob/main/CHANGELOG.md) reverses that rule: where the text is generic, the skill may add a specific detail the model believes is true. It still has to keep every claim from the original, and treats a lost or changed claim as an error. When it lacks a detail it doesn't know, it asks or writes a simpler sentence.

In technical writing, a detail the model believes is true can still be wrong: a version number, a flag name, an API limit. If you don't want that risk, say so in the request:

```text
/humanizer
Don't add numbers, version names or features that aren't in the original.
If information is missing, list questions for me instead of filling it in.

[the text]
```

After the skill finishes, run `git diff --word-diff` on the file to see every changed word. Check numbers, names and paths first.

## Not a tool for beating AI detectors

According to the README, Humanizer edits for human readers, doesn't try to get past AI detectors, and detectors still flag most of its output.

The often-quoted "16 out of 16" comes from [a blind test a user ran and posted as an issue](https://github.com/blader/humanizer/issues/229). Judges rated quality only, without being told which text was AI-written, and picked Humanizer's rewrite over the raw AI text all 16 times. In the same test, the share flagged as AI by the detector only dropped from 100% to about 98.6%. It's one person's test with 16 pairs: enough to show a direction, not a controlled study.

Another limit comes from the source itself. The README cites [a 2026 paper by El Attar et al.](https://arxiv.org/abs/2606.04177) as a caution that most signals change with the model and the type of text. A paragraph with two or three of these patterns isn't necessarily AI-written. Don't use the list to conclude that someone used AI.

The skill also knows when to leave text alone. Chat messages, comments and angry reviews are usually human already, so it only rewrites them when two unrelated tells appear, and it keeps the writer's anger at full strength.

## Fitting it into an existing writing workflow

If you already have your own writing skill, like the workflow in the [post on writing a Claude Code skill](/ai-for-devs/viet-skill-rieng-cho-claude-code), you can call Humanizer as a review step. When another task uses it (a pull request, a commit message, a document), the skill runs in embedded mode and returns only the final text. For example, in your `SKILL.md`:

```markdown
## Voice review

After the draft is written, run /humanizer in file mode on the new post.
- Don't add numbers or new feature names.
- Keep every sentence that carries a source link; wording may change, URLs may not.
- Report any sentence that was removed so I can check it.
```

The repo behind [my personal site](/) has a `write-blog-post` skill with its own voice rules for Vietnamese: no "không chỉ... mà còn" (not only... but also), no forced triads, no stock words like "mạnh mẽ" (powerful), "liền mạch" (seamless) or "hành trình" (journey). Those three rules match Humanizer's patterns 1, 6 and 12. The two work together: rules in your own skill keep the draft cleaner from the start, and Humanizer is the final pass with a longer list.

## Where to start

1. Install the skill and run it on something you already published that feels "AI-ish", to see what it changes.
2. On the next run, add two or three paragraphs of your own writing and compare the result with the run without a sample.
3. For languages other than English, add your own stock-word list to the request or to your project's writing skill.
4. For technical posts, say "don't add numbers" and read the diff before committing.
