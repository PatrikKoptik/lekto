---
name: lekto-fas
description: Plan a Lekto feature with the maintainer in a question-and-answer game (FAS, "Frage-Antwort-Spiel"). Both sides ask and claim; Claude checks every claim against the code, the vault, the docs and best practice, keeps what is settled in a vault note, and writes the plan only when every point is settled. Use when the user types /lekto-fas, says "Wir machen ein FAS", or asks to work a feature through in questions and answers before planning it.
argument-hint: "<feature or plan note>"
---

# FAS: plan a feature in a question-and-answer game

The game turns an idea into a plan the maintainer approves. It ends when every point is settled,
not before. The rule and its origin: `.knowledge/process/fas.md`.

## Roles

- **The maintainer** asks, claims and comments.
- **Claude** asks back and makes claims of its own. It checks every claim, the maintainer's and its
  own, against the code, the vault, `docs/` and best practice, and says what it found and where:
  `path:line`, a note's name, a URL with the date it was read. A claim it could not check is
  marked as unchecked; nothing is assumed silently.
- **Both** settle what holds. Claude decides nothing on the maintainer's behalf. An earlier
  principle or decision is context with its date, not a reason to rule an option out
  (`.knowledge/process/principles-are-revisable.md`).

Chat in German (`.knowledge/process/language.md`). During the game, no code changes.

## Start

1. Read `.knowledge/INDEX.md`, then every note on the topic (plan, open note, `architecture/`,
   `decisions/`) and the process notes the game relies on:
   `.knowledge/process/plan-first.md`, `.knowledge/process/questions-in-dialog.md`,
   `.knowledge/process/feature-fit.md`, `.knowledge/process/whole-scope.md`,
   `.knowledge/process/decide-now.md`, `.knowledge/process/reuse-and-flexibility.md`.
2. Check the idea against the feature map (`.knowledge/architecture/features.md` and its parts)
   and the rejected ideas (`.knowledge/decisions/2026-10-29-rejected-ideas.md`).
3. Read the code the topic touches, and search for every place with the same purpose.
4. Open the game's note `.knowledge/open/<topic>-fas.md` (`type: open`, `status: open`), linking
   `[[fas]]` and the topic's plan or open note, with three sections:
   - **Ausgangslage (geprüft, <date>)**: what exists today, each point with its source.
   - **Offen**: the numbered points still to settle.
   - **Festgestellt**: the settled points, each with who settled it and the date.

   Run `uv run tools/index.py` in the vault, then commit and push to the vault's `main`.
5. First message: the starting point in a few lines with sources, Claude's first claims, and the
   first round of questions.

## Each round

- **Answer** the maintainer's questions with evidence. For each claim say whether it holds,
  holds in part or does not, and why, with the source.
- **Claim** what the code, the notes or best practice imply, marked as Claude's claim, with the
  source. For best practice, compare how comparable systems solve it and name them.
- **Ask** in text, never in a selection dialog (`.knowledge/process/questions-in-dialog.md`):
  numbered and collected in one message, each with what it is about, why it matters (what
  changes for users, callers, data or effort), the sensible options with their consequences,
  and a recommendation with its reason. Ask only real decisions; what has a clear
  recommendation and decides nothing the maintainer must see becomes a claim instead.
- **Record** after every answer: move settled points from Offen to Festgestellt, add the points
  the answer opened, run `uv run tools/index.py`, commit and push the note.

## What the game must settle

Before it ends, each of these is settled or stated not to apply:

- **Touch points** (`.knowledge/process/feature-fit.md`): what it uses, extends, unifies, and
  what it contradicts.
- **Whole scope:** every place with the same purpose is in or out, decided
  (`.knowledge/process/whole-scope.md`).
- **Data model** and what happens to existing data (migration, recalculation, jobs).
- **Behaviour:** when it runs, in which order with the rules and the pipeline, errors and their
  reasons with codes, limits, performance and how it is measured.
- **Rights:** who sees and changes what; tokens and scopes.
- **Surfaces:** REST and `API_VERSION`, MCP, events and webhooks, rules, templates, the UI
  (whether a mock is needed: light and dark, desktop and phone).
- **Clients:** pylekto, lekto-homeassistant, the migration client.
- **Docs:** the pages in `docs/` that change.
- **Acceptance criteria:** testable "done when", also for rights, API errors and existing data
  (`.knowledge/process/plan-first.md`).
- **New dependencies**, if any, agreed (`.knowledge/process/dependencies.md`).

## End

1. The game ends only when Offen is empty. Nothing moves to "later"
   (`.knowledge/process/decide-now.md`); a point deliberately left open gets an open note of its
   own, shown to the maintainer.
2. Say that the game is over, then write the plan in `.knowledge/plans/<name>.md` (or update the
   topic's plan): decisions with who and when, the draft, acceptance criteria, touch points, the
   docs pages, the cut into pull requests, the steps (a mock first where there is UI).
3. Close the game's note: `status: done`, a line linking the plan, `git mv` to `closed/`
   (`.knowledge/process/knowledge-notes.md`). Run `uv run tools/index.py`, commit and push.
4. Present the plan briefly in the chat and wait for approval. No code before it.
