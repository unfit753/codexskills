# TUI Taste Manifesto

Use this when the task needs taste, not just a checklist.

## The Promise

A great TUI is not a worse GUI. It is a different kind of machine.

It should feel:

- Immediate: every keypress changes something meaningful.
- Spatial: the user knows where things live without reading labels twice.
- Dense: more useful signal per square inch than a web UI, without making the user decode the screen.
- Quiet: no chrome begging for attention.
- Alive: data changes in place, with just enough motion or contrast to show life.
- Sharp: alignment, rhythm, and labels make the screen feel engineered.
- Local: it belongs in the user's shell, repo, server, SSH session, and workflow.

The web UI has to justify itself after this exists.

## The Envy Test

Before finalizing a design, ask:

- What can the user do here in two keystrokes that would take a web UI five clicks?
- What context stays visible here that a modal-heavy app would hide?
- What live signal can be understood at a glance?
- What can be copied, piped, opened, killed, filtered, jumped to, or inspected without leaving the terminal?
- What part of the design makes the user feel like they are operating an instrument, not filling out a form?

If there is no answer, the design is merely adequate.

## Terminal Advantages To Exploit

Exploit:

- Keyboard locality: commands, focus movement, search, and action should be close to the home row.
- Text density: tables, logs, diffs, metrics, and structured output are terminal-native material.
- Shell adjacency: files, processes, logs, git state, Kubernetes objects, jobs, queues, requests, and local models are already nearby.
- Remote operation: SSH should feel first-class.
- Composability: copy paths, commands, IDs, JSON, logs, and filters without ceremony.
- Persistence: layout should become muscle memory.

Do not compete on:

- Hero graphics.
- Marketing copy.
- Drag-heavy interaction.
- Form-heavy workflows.
- Decorative animation.

## The Feeling Palette

Choose one dominant feeling and design toward it.

Cockpit:

- Live, dense, operational.
- Use metric clusters, sparklines, event streams, and strong status rails.
- Best for monitors, queues, servers, agents, builds, deployments.

Workbench:

- Manipulative, focused, reversible.
- Use master-detail, previews, staged changes, undo, action hints.
- Best for git, files, data cleanup, API requests, config editing.

Control Room:

- Multi-system, alert-aware, command-heavy.
- Use command mode, filters, scoped views, health summaries.
- Best for Kubernetes, lab clusters, CI fleets, multi-host tools.

Ledger:

- Calm, tabular, exact.
- Use aligned numbers, totals, filters, drill-downs, export/copy.
- Best for audit, finance, inventory, reports, compliance.

Inspector:

- Object-first, forensic, drill-down.
- Use object list, metadata pane, raw view, diff/history, related objects.
- Best for logs, traces, records, security findings, manifests.

Notebook:

- Reading and composing in flow.
- Use panes, outline, preview, search, references, minimal chrome.
- Best for docs, notes, prompts, markdown, queries.

## The Heat Rule

Not every part of the screen gets to be exciting.

One region is hot:

- Current focus.
- Critical alert.
- Main live signal.
- Active command/search.

Two or three regions are warm:

- Supporting metrics.
- Secondary actions.
- Related context.

Everything else is cool:

- Labels.
- Borders.
- Inactive panes.
- Background metadata.

If everything glows, nothing matters.

## The Clarity Rule

The best TUI is not the one with the most information. It is the one where the right information survives stress.

When compactness and clarity fight, clarity wins until the user can:

- Find the selected object instantly.
- See the active mode and filter.
- Read the primary metrics without decoding abbreviations.
- Predict where detail will appear.
- Act without wondering which pane owns the shortcut.

After that, compactness can earn its place.

## Delight Without Clutter

Add delight through:

- Ruthless alignment.
- Fast fuzzy jump.
- A command mode that feels inevitable.
- Tiny charts that answer real questions.
- Delta flashes that reveal change without shouting.
- Copy/open actions exactly where the user wants them.
- A help overlay that makes the app feel deep, not confusing.
- Empty states that teach the next useful action.
- Theme restraint: one identity accent plus semantic colors.

Avoid fake delight:

- ASCII banners after first launch.
- Borders around every widget.
- Decorative glyph soup.
- Long shortcut footers.
- Spinners that hide missing state design.
- Big titles repeating what the shell command already told you.

## The Killer Interaction

Every serious TUI should have one killer interaction. Name it before building.

Examples:

- Type `:pod` and jump from cluster overview to filtered pods instantly.
- Press `/oom` and watch a live process table collapse to the problem.
- Hit `z` on a sparkline and get a full-screen timeline without losing place.
- Press `Enter` on a failed job and land on the exact failing log region.
- Hit `y` to copy the selected object ID, path, command, or JSON pointer.
- Press `.` to repeat the last action against the next selected row.

This is where the TUI earns loyalty.

## Boring Smells

Redesign when you see:

- A dashboard where every panel has the same weight.
- A table whose useful columns are off-screen.
- A footer with more shortcuts than data.
- A detail pane that repeats the selected row.
- A live monitor that jumps while the user reads.
- A command mode that is slower than typing the raw command.
- Color that says "styled" but not "informative."
- A help screen that is just a key dump.
- A layout that only looks good at the developer's terminal size.

## Taste Pass Questions

Before final handoff, answer:

- What did we remove to make the screen stronger?
- What remains visible during the user's most anxious moment?
- Where does the eye land first, second, third?
- What is the fastest path from seeing a problem to acting on it?
- What survives at `80x24`?
- What makes this feel native to the terminal rather than trapped there?
