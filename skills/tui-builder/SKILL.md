---
name: tui-builder
description: Design, build, and critique polished terminal user interfaces. Use when Codex needs to create or improve a TUI, terminal dashboard, live monitor, admin console, file/resource browser, API client, git/dev tool, Ratatui app, Textual app, Bubble Tea app, curses-style UI, keyboard-driven workflow, compact terminal data display, responsive terminal layout, live updating terminal view, TUI screenshot/layout critique, or assistant packet/JSON/ASCII/SVG exported from the TUI Sketchpad tool.
---

# TUI Builder

## Overview

Use this skill to make terminal interfaces feel native to the terminal: compact, fast, keyboard-driven, readable under pressure, and visually sharp without clutter. Treat the terminal as a fixed-cell instrument with spatial memory, not as a web page squeezed into monospace.

The bar is not "usable for a terminal app." The bar is: a terminal-first user should feel faster, calmer, and more in command here than they would in a browser tab or desktop wrapper. If the design does not create that feeling, keep cutting, sharpening, and rebalancing.

Compactness is not the goal. Compactness is a tool for preserving context. If compression makes the screen slower to understand, it failed.

When the user provides a TUI Sketchpad export, treat the sketch as the spatial source of truth. The skill's job is to fill in missing intent, data semantics, interaction, live states, collapse rules, and implementation details around the sketch. Do not redesign from scratch unless the sketch fails the task.

If the user needs spatial iteration before design or implementation, offer the bundled sketch tool at `assets/tui-sketch-tool/index.html`. Ask them to use "Copy assistant packet" and paste the result back.

## Core Workflow

1. Define the job.
   - Identify user, task, data source, live/static behavior, risky actions, and smallest terminal size worth supporting.
   - Name the emotional target: cockpit, command deck, quiet ledger, battle board, inspector, workshop, or notebook.

2. Inventory the data.
   - Separate primary signals, secondary details, actions, filters, alerts, histories, and drill-down content.
   - Map the questions the screen must answer, especially under stress: what changed, what broke, what matters now, what is selected, what can I do next.

3. Create a density budget.
   - Classify each item as always visible, visible on focus, collapsible, searchable, help-only, or omitted.

4. Wireframe in terminal cells before coding.
   - Produce at least two text wireframes for non-trivial work: usually `80x24` and `120x36`.
   - Mark fixed regions, scroll regions, focus order, truncation rules, and collapse behavior.
   - When density/readability tradeoffs matter, produce A/B variants: a readable baseline and a denser challenger.
   - For A/B variants, define the task questions used to judge them.

5. Define the interaction grammar.
   - Specify focus movement, command/search mode, selection, bulk actions, help overlay, back/cancel behavior, and destructive confirmations.

6. Define live-data behavior.
   - Specify refresh rate, stale indicators, loading/error/empty states, delta highlights, row identity, jitter prevention, and backpressure.

7. Choose the framework by project constraints.
   - Read `references/framework-selection.md` when implementing or recommending Textual, Bubble Tea, Ratatui, or lower-level terminal libraries.

8. Run a taste pass.
   - Read `references/taste-manifesto.md` and ask what would make the user prefer this to a web UI.
   - Read `references/design-review-loop.md` when revising a design, critiquing a layout, or deciding what to remove/promote/collapse.
   - Read `references/clarity-density-ab.md` when a layout risks becoming compact at the cost of clarity.
   - Identify the one interaction that should feel ridiculously fast.

9. Build the smallest convincing vertical slice.
   - Include one real data view, one navigation path, one live update path if relevant, and one resize path.

10. Verify in real terminal sizes.
   - Use `references/verification-checklist.md` before final handoff.

## Reference Map

- Read `references/sketch-tool-workflow.md` first when the user provides a TUI Sketchpad assistant packet, JSON, ASCII sketch, SVG preview, or screenshot derived from the sketch tool.
- Read `references/taste-manifesto.md` first when the work needs a strong design point of view, a visual direction, or critique beyond generic usability.
- Read `references/design-review-loop.md` when evaluating an existing TUI, improving a first draft, or deciding what information belongs where.
- Read `references/design-principles.md` for compactness, hierarchy, color, typography, live data, and anti-clutter rules.
- Read `references/clarity-density-ab.md` when comparing layout variants, fighting clutter, or preventing over-compression.
- Read `references/pattern-library.md` for reusable TUI patterns such as cockpit, master-detail, command mode, focus zoom, live table, and help overlay.
- Read `references/wireframe-template.md` before producing design artifacts, especially for dense dashboards or responsive layouts.
- Read `references/btop-teardown.md` when the user references btop, system monitors, cockpit-style dashboards, or "dense but readable" terminal aesthetics.
- Read `references/example-gallery.md` when the task needs taste calibration, inspiration, or comparison to existing high-quality TUIs.
- Read `references/framework-selection.md` before implementation or when choosing between Python, Go, Rust, or lower-level terminal stacks.
- Read `references/verification-checklist.md` before final review or when critiquing a screenshot/layout.

## Output Contract

For design-only tasks, return:

- A concise design diagnosis or intent statement.
- The intended feeling and the interaction that should make the user grin.
- The question map for complex or data-dense screens.
- One or more terminal wireframes for the target sizes. Include A/B variants when compactness is a meaningful tradeoff.
- For A/B variants, the task questions or task probe used to compare them.
- Interaction grammar.
- Data density/collapse rules.
- A short clarity-vs-density verdict.
- Live-data behavior if applicable.
- Verification risks.

For sketch-tool inputs, additionally:

- Preserve the user's region geometry unless a clear task failure requires changing it.
- Translate each named region into purpose, data, state, and behavior.
- Fill in blanks: question map, interaction grammar, focus order, collapse rules, live-data behavior, and implementation mapping.
- Call out only the geometry changes that are necessary, with reasons.

For implementation tasks, additionally:

- Follow the existing project framework and style if one exists.
- Prefer built-in widgets/components before custom rendering.
- Keep the first version narrow: real data, real navigation, real resize behavior.
- Add tests or smoke checks proportional to risk.
- Run or document terminal-size verification before final handoff.

## Design Guardrails

- Do not add decorative complexity that makes scanning harder.
- Do not make a layout denser unless the extra context improves decisions faster than it costs readability.
- Do not wrap table text by default; truncate or move overflow to a detail pane.
- Do not rely on color alone to communicate state.
- Do not let live updates resize panels, shuffle focus, or destroy spatial memory.
- Do not hide navigation state; the user should always know where they are and how to get back.
- Do not preserve information that does not answer a current user question or support a fast next action.
