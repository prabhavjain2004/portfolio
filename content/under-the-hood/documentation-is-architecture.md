---
title: "Documentation Is Architecture: How I Structure Projects for AI Coding Agents"
date: 2026-12-06
summary: The documentation structure I use so AI coding agents know what we're building, how it should work and where it stands.
---

Give an AI a prompt, get a beautiful UI, connect a database, deploy it, share the link, and congratulations - you've built a product.

At least that's what the demo makes it look like. 😂

But then someone actually starts using it. Authentication gets complicated. Two users can access each other's data. A background task fails. The database structure doesn't support a new feature. And that beautiful dashboard starts behaving like it has a personal problem with you.

**Building something that looks like a product and building something that actually works like a product are two very different things.**

I've been working on larger software projects, and one thing I've realised is that writing code isn't always the difficult part. Understanding what we're building, keeping track of decisions and making sure everything works together becomes increasingly difficult as a project grows.

Tools like Claude Code can explore repositories, write code and help build complex systems. But the quality of their output depends heavily on the context they're given. You can't throw a massive project at an AI with a two-line prompt and expect it to understand every business requirement and architectural decision.

Well, you can try. But good luck debugging the result.

![A chat where a two-line auth prompt gets an agent that says you are absolutely right, rewrites the database, and admits it does not run](/under-the-hood/meme-prompt.svg)

This is why I've started maintaining a structured documentation system for larger projects. Not just a README with installation instructions, but a set of documents that explain what we're building, how it should behave, how it should be implemented and what the AI agent needs to know while working on it.

<div class="callout">
<strong>Want to skip to the good part?</strong> Here's the <a href="https://github.com/prabhavjain2004/project-docs-example">example documentation</a> and the <a href="https://github.com/prabhavjain2004/project-docs-skill">skill that generates it</a>.
</div>

---

## 01. The problem isn't always the code. Sometimes it's the context.

Imagine building a fairly large SaaS platform.

You've got authentication, workspaces, user permissions, tasks, integrations, notifications, background jobs and probably another 20 features that seemed like a good idea during planning.

Now ask an AI agent to implement workspace management.

It might write perfectly valid code. But does it understand your workspace hierarchy? Does it know how permissions work? Does it know whether users can belong to multiple workspaces? Does it understand how this connects to billing?

Maybe it does. Maybe it makes assumptions.

And assumptions are where things get interesting. Not always in a good way.

![A context window bar filled with node_modules, stack traces and repeated explanations, leaving 1 percent for business requirements](/under-the-hood/meme-context.svg)

Every new conversation can introduce slightly different interpretations of the same system. I don't want to explain the entire product every time I open a new Claude Code session. I also don't want important architectural decisions buried somewhere in an old conversation.

I want the project itself to carry its context.

## 02. My documentation structure

**See the full example:** [project-docs-example on GitHub](https://github.com/prabhavjain2004/project-docs-example)

Every document has a specific job. Instead of putting everything into one massive Markdown file, I separate product requirements, design decisions, technical implementation, UI/UX and project progress.

Here's what it looks like for a restaurant POS, the example I'll use here:

```text
CLAUDE.md
docs/
│
├── prd.md
│
├── hld/
│   ├── 00-index.md
│   ├── phase-0-foundation.md
│   ├── phase-1-access.md
│   ├── ...
│   └── phase-6-billing.md
│
├── tech_approach/       (same phase files)
│
├── ui_ux/               (same phase files)
│   └── design_progress.md
│
├── progress.md
├── rules.md
├── braindump.md
└── glossary.md
```

This is my starting point for projects that justify this level of documentation. Not every project needs all these files. A small landing page probably doesn't need an entire documentation department.

## 03. PRD - Why are we even building this?

Example: [docs/prd.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/docs/prd.md)

Everything starts with the Product Requirements Document.

It covers things like:

- What problem are we solving?
- Who are the users?
- What are the main goals?
- Which features are included?
- What is outside the scope?
- What should the product achieve?

Technical implementation should follow product requirements, not the other way around. There's no point spending three days designing an elaborate notification system if the product doesn't actually need one.

## 04. HLD - What did we decide, and why?

Example: [docs/hld/](https://github.com/prabhavjain2004/project-docs-example/tree/main/docs/hld)

Next comes the High-Level Design. Many engineers use that name for architecture diagrams; I use it for design decisions and the reasons behind them.

The PRD might say a table can have only one open session. The HLD says how we decided to guarantee that, and why:

> The database enforces one open session per table, *because* two phones can submit at the same moment, and application checks alone race.

The reason is the important part. Six weeks later, neither I nor the agent has to guess whether that constraint can be removed.

## 05. Tech Approach - Okay, but HOW are we building it?

Example: [docs/tech_approach/](https://github.com/prabhavjain2004/project-docs-example/tree/main/docs/tech_approach)

The Tech Approach documentation explains how each decision gets built: tables and fields, endpoints, permissions, background jobs and the exact constraints.

Why keep this separate from the HLD? Because a decision and its implementation change at different speeds. I might swap a library or rename a table without changing why a table has only one open session.

## 06. Numbered IDs - Because finding things shouldn't become a treasure hunt

Instead of referring to vague sections, every item gets an ID in the form `P.T.S`: phase, topic and item.

The trick is that **the same number means the same topic everywhere.** Topic `4.6` is table sessions:

| ID | Document | What it says |
|---|---|---|
| `PRD_4.6.3` | PRD | A table can have only one open session |
| `HLD_4.6.2` | HLD | The database enforces it, and why |
| `Tech_4.6.2` | Tech Approach | A partial unique index, and how to create or join a session |
| `UX_4.6.1` | UI/UX | What a second guest at the table sees |
| Task `4.6` | Progress | The work, and how we know it's done |

Now I can tell an agent "implement task 4.6" and it knows exactly what to read. No explaining the whole feature again. Small thing, but surprisingly useful.

## 07. The supporting files - The stuff that keeps everything sane

### progress.md - What's actually done?

Example: [docs/progress.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/docs/progress.md)

This is where I track development progress. Every task points back to its IDs and says what "done" means:

```markdown
### 4.6 Table sessions
Refs: PRD_4.6, HLD_4.6, Tech_4.6, UX_4.6
Done when: two simultaneous first orders make one session.

- [ ] 4.6.1 Table and partial unique index
- [ ] 4.6.2 Create-or-join, with a concurrency test
```

Each item is marked Not Started, In Progress, Blocked or Done.

It helps avoid a situation where an AI agent confidently tells you that a feature is complete when half of its subtasks are still sitting there. We've all seen enough optimistic AI responses.

![A progress file marking authentication done while password reset is TODO, permissions return true and tests are skipped](/under-the-hood/meme-progress.svg)

### rules.md - Ground rules for the AI

Example: [docs/rules.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/docs/rules.md)

This document defines how the AI agent should work within the project:

- Coding conventions.
- Architectural boundaries.
- Database modification rules.
- Security expectations.
- Documentation update requirements.
- How to inspect existing code before introducing changes.

I don't want an agent inventing its own architecture every time I ask it to implement something.

### ui_ux/ - Yes, the UI matters too

Example: [docs/ui_ux/](https://github.com/prabhavjain2004/project-docs-example/tree/main/docs/ui_ux)

This folder follows the same numbering. Phase 0 holds the global rules such as colours, sizes and screen states. The other phase files describe their own screens, and `design_progress.md` tracks which ones are designed and polished.

Honestly, having an AI agent randomly invent button styles across 15 different screens is not something I want to deal with.

### braindump.md - My AI whiteboard

Example: [docs/braindump.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/docs/braindump.md)

This is probably one of my favourite parts of the structure.

Not every idea needs to become a formal requirement immediately. Sometimes I'm exploring a feature, thinking about a different technical approach, researching an integration or just discussing an idea with Claude.

So `braindump.md` is an informal, dated space where I can put down rough ideas, compare approaches, identify possible problems and keep questions I haven't answered yet.

Once something is finalised, it moves into the appropriate document: the PRD, HLD, Tech Approach or UI/UX. Anything still unresolved stays here, marked as an open question, so the agent doesn't treat it as a decision.

**Think of it as a shared thinking space between me and the AI, not another requirements document.**

### glossary.md - What do our words mean?

Example: [docs/glossary.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/docs/glossary.md)

A short dictionary. In a restaurant POS, "session" could mean a login or a table's visit. Writing it down once stops the agent from logging someone out when I meant closing a table.

## 08. CLAUDE.md - The entry point for the AI

Example: [CLAUDE.md](https://github.com/prabhavjain2004/project-docs-example/blob/main/CLAUDE.md)

**How does Claude Code actually know that all these files exist?**

It doesn't magically understand every document just because I've created a `docs/` folder. That's where `CLAUDE.md` comes in.

I keep one at the root of larger projects. It explains the project, maps the documentation and tells the agent where to look depending on what it's working on. A simplified version:

```markdown
# Project Guide

You are working on [Project Name].

## Documentation Structure

- docs/glossary.md
  Shared vocabulary.
- docs/prd.md
  What the product must do.
- docs/hld/00-index.md
  Design decisions and their reasons.
- docs/tech_approach/00-index.md
  Technical specifications.
- docs/ui_ux/00-index.md
  Visual and interaction rules.
- docs/progress.md
  Tasks and status.
- docs/braindump.md
  Informal ideas and open questions.

The same P.T.S number is the same topic in
the PRD, HLD, Tech Approach, UI/UX and progress.

## Instructions

- Before starting a task, read every ID
  listed on it.
- Inspect the existing code before implementing.
- Check progress before starting, and update it
  when tasks are completed.
- Record unresolved decisions in docs/braindump.md
  instead of guessing.
- Treat docs/braindump.md as ideas, not requirements.

## Project Rules

@docs/rules.md
```

![CLAUDE.md imports docs/rules.md directly and only points to the other documents, which are read when a task needs them](/under-the-hood/claude-md-map.svg)

There's an important distinction in that last line. Claude Code supports importing Markdown files using `@path` syntax, so `@docs/rules.md` is an actual import: its contents are loaded into context.

The other paths are only a map. Mentioning a file or folder in `CLAUDE.md` doesn't load it. Claude reads those documents when a task calls for them, which means I don't need everything loaded into every conversation.

**CLAUDE.md tells the AI how to navigate the project. The documentation provides the actual knowledge.**

## 09. How everything connects

![Product idea flows into the PRD, HLD, Tech Approach, implementation and progress, with rules and the braindump feeding in from the side](/under-the-hood/docs-flow.svg)

UI/UX sits alongside the Tech Approach under the same numbers. Rules guide how the agent works along the way, the braindump holds what we're still exploring, and `CLAUDE.md` connects the agent to all of it.

The documents are connected, but they shouldn't all repeat the same information. That's the whole point.

## 10. Why I find this useful with Claude Code

Let's say I ask Claude Code to implement table sessions. Ideally, it should first read:

1. Task `4.6` in progress.
2. `PRD_4.6`, the requirements.
3. `HLD_4.6`, the decisions and reasons.
4. `Tech_4.6` and `UX_4.6`, the implementation and screens.
5. The project rules.

It should also inspect the existing repository rather than blindly trusting the documentation.

The documentation also gives us something to validate the implementation against. Can a table end up with two open sessions? Does the code match the database design? Have the relevant progress items been updated?

Of course, documentation doesn't magically make AI-generated code correct. You still need code reviews, testing and engineering judgment.

And documentation needs maintenance. An outdated architecture document can be worse than none at all, because the agent might confidently follow something that no longer exists.

## 11. So I automated the documentation itself

If structured documentation makes AI-assisted development better, why should creating it be such a manual process?

So I built it: [project-docs-skill](https://github.com/prabhavjain2004/project-docs-skill), a skill that interviews you before generating the documentation. Install it with:

```bash
npx skills add prabhavjain2004/project-docs-skill
```

Then ask your agent: *"Help me document my new project."*

It isn't meant to just ask for the project name and tech stack. It's meant to understand the product:

- What problem are we solving?
- Who will use this product?
- What are the main workflows?
- What roles and permissions are required?
- What happens when two users perform the same action?
- What data needs to be stored?
- Which external services are involved?
- What are the expected usage patterns?
- What are the infrastructure constraints?
- What should the system explicitly NOT do?

And it's told not to accept every answer without questioning it. If I say I want to support 50,000 users, it asks how many at once. If I say I want microservices, it asks why. If I haven't decided how authentication should work, it records that as an open question in the braindump rather than inventing an answer.

After collecting enough context, it proposes a size (small, medium or large), confirms the plan with you, writes the documents with numbered IDs and progress trackers, and checks the IDs and links. A project with no UI gets no UI documents.

It's an early version, so tell me where it asks silly questions.

And no, the goal isn't to generate 50 Markdown files that nobody reads. 😂 The goal is documentation that is genuinely useful during development.

---

## Final thoughts

We can generate interfaces, write APIs and deploy applications much faster than before. But being able to generate code doesn't mean we know what we're building.

I'm still improving this approach, and I don't think there's one perfect structure for every project. But for larger projects, separating what we're building, what it should do, how it should work and where development stands has made a lot of sense to me.

**AI can help you write the code. But you still need to give it a reason to write the right code.**

---

*Under the Hood is where I share the engineering decisions, experiments, systems and occasionally the mistakes behind the things I build.*

*Written by Prabhav Jain.*
