# TUI Sketchpad Workflow

Use this when the user provides a TUI Sketchpad assistant packet, JSON export, ASCII sketch, SVG preview, or screenshot. The sketch is not a loose suggestion; it is the user's spatial design input.

## Read Order

1. SVG or screenshot: use for visual hierarchy, rough composition, color/tone, and what the user likely cares about.
2. JSON: use for exact terminal size, region coordinates, labels, tones, notes, border/fill/title choices, and layer order.
3. ASCII: use as a fallback or quick text-only overview.
4. Notes: treat notes as direct user intent.

If the sources conflict, prefer explicit notes, then JSON geometry, then visual SVG/screenshot, then ASCII.

## Interpretation Rules

- Preserve geometry by default.
- Treat region labels as intent hints, not final UI copy.
- Treat tones as design annotations:
  - `focus`: hot region or dominant task surface.
  - `change`: area the user wants altered or explored.
  - `keep`: area likely approved.
  - `remove`: candidate for deletion or demotion.
  - `question`: unresolved design question.
  - `risk`: critical state, warning, or fragile interaction.
  - `panel`: neutral structure.
- Treat notes as higher priority than labels.
- Treat `border`, `fill`, and `title` as visual intent, not mandatory implementation details if the target TUI framework cannot match them directly.

## Fill-The-Blanks Pass

For each region, infer and document:

```text
Region:
Purpose:
Data shown:
Primary question answered:
State: normal / focus / selected / stale / error / loading / empty
Interaction:
Overflow behavior:
Collapse behavior:
Implementation widget:
```

Do not ask for all of these unless blocked. Infer reasonable defaults and call out assumptions.

## Geometry Change Policy

Only recommend changing sketch geometry when one of these is true:

- The hot region is not large enough for the core task.
- A P0 state such as error, stale data, focus, selection, or scope is hidden.
- A region cannot fit its minimum useful content.
- Live updates would cause jitter or unreadable churn.
- Resize/collapse behavior cannot preserve the user's task.
- A region marked `remove` can be cut without losing a task question.

When changing geometry, give a reason tied to the task, not personal taste.

## Expected Output From A Sketch

Return:

1. Sketch read: one paragraph describing the layout as understood.
2. Question map: what each major area must answer.
3. Region table: purpose, data, behavior, and widget mapping.
4. Interaction grammar: focus order, commands, search/filter, help, escape/back.
5. Live-state rules: refresh, stale/error/loading/empty, delta handling.
6. Collapse rules: wide, medium, narrow, short.
7. Implementation notes for the chosen framework.
8. Necessary sketch changes only.

## What Not To Do

- Do not replace the sketch with a generic cockpit/master-detail layout.
- Do not optimize for compactness unless the sketch asks for it or the task requires it.
- Do not erase user-marked `keep` regions unless they break a P0 task.
- Do not treat visual marks as final colors; translate them into semantic styling.
- Do not invent many new panels. Fill missing behavior before adding geometry.

## Useful Phrases

- "I am preserving the sketch geometry and filling in behavior."
- "This region needs a state contract, not a new panel."
- "The sketch implies this focus order..."
- "The only geometry change I recommend is..."
- "This note should become a detail-pane behavior rather than a visible column."
