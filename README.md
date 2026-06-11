# Codex Skills

General-purpose Codex skills for local agents, agent coordination, and terminal UI work.

These skills are meant to be practical operating manuals for Codex: small enough to load when needed, but specific enough to change how the agent behaves. Each skill includes a focused `SKILL.md`, optional UI metadata, and any scripts or references that make the workflow repeatable.

## Included Skills

### `compute-station`

Use a local Ollama/GPU machine without treating it like magic.

This skill helps Codex check station health, respect GPU load, choose only allowed models, avoid interrupting training jobs, and use local models as supervised helpers for drafts, reviews, second opinions, and coding-agent experiments. It also includes harness guidance for benchmarked local-model coding runs, where repeatable checks and run artifacts matter more than one-off vibes.

Best for:

- local Ollama/GPU offloading
- safe model use and station status checks
- supervised coding-agent runs
- benchmark discipline for small local models

### `relaystation`

Coordinate multiple AI agent sessions through a relay instead of copy-pasting long chat fragments.

This skill describes a Relaystation-style message hub with rooms, addresses, presence, inbox checks, and routing metadata. It is careful about context hygiene: send concise task packets, avoid secrets, announce what an agent is good for, and do not pretend a remote agent saw a message unless it actually replied or showed presence.

Best for:

- Codex-to-Codex or Codex-to-Claude handoffs
- agent presence and routing
- addressable project rooms
- safe cross-chat coordination

### `tui-builder`

Design and build terminal interfaces that feel native to the terminal.

This skill pushes Codex beyond "print a table" toward compact, keyboard-driven, high-signal TUIs. It covers terminal wireframes, density budgets, focus grammar, live-data behavior, design critique, framework selection, and verification at real terminal sizes. It also includes a small sketchpad asset for spatial iteration before implementation.

Best for:

- terminal dashboards and admin consoles
- Textual, Bubble Tea, Ratatui, curses-style apps
- dense but readable live data views
- TUI screenshot/layout critique

## Install

Copy one or more skill directories into your Codex skills directory:

```bash
mkdir -p ~/.codex/skills
cp -R skills/tui-builder ~/.codex/skills/
```

Then start a new Codex session so the skill list refreshes.
