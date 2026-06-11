# Design Review Loop

Use this when improving a TUI draft, critiquing a screenshot, or deciding what to remove, promote, collapse, or A/B test.

## The Question Map

Before layout, name the questions the screen must answer. Dense data is useful only when it answers these questions faster.

```text
Question                         Priority   Where answered        Always visible?
What is selected?                P0         row highlight + rail  yes
What changed recently?           P0         delta cells + log     yes
What broke or needs action?      P0         alert column + top    yes
What scope am I in?              P0         top rail              yes
What can I do next?              P1         footer/help           yes/context
Why is this happening?           P1         detail pane           focus
What is the history/trend?       P2         sparkline/log         focus/collapse
What are the rare actions?       P3         help/command mode     no
```

If a datum does not answer a question, remove it, collapse it, or move it to detail/search/help.

## Three-Pass Review

Pass 1: First glance.

- What does the eye hit first?
- Is the hot region the right region?
- Can the user tell the current scope, mode, focus, and risk state in one second?
- Does the screen answer the user's most anxious question?

Pass 2: Surgery.

- Promote: information needed to act now.
- Keep: information that supports the current task.
- Demote: useful only after focus or selection.
- Collapse: useful but not always.
- Move: belongs in command/search/help/log/detail.
- Cut: does not answer a current question.

Pass 3: Flow.

- Name the shortest path from seeing a problem to acting on it.
- Count keystrokes for the core action.
- Check that feedback appears where the user's eyes already are.
- Check that `Esc` backs out without destroying context.

## Promotion Matrix

```text
Item                         If used for...              Placement
Current object identity      orientation/action          always visible
Risk, stale, error           safe decisions              always visible
Primary metric               scan/compare                main region
Secondary metric             explain/confirm             detail or warm region
Long text/blob/json          inspect/copy                detail/zoom/raw view
Rare shortcut                discovery                   help overlay
Rare action                  command flow                command mode
Historical trace             trend                       sparkline/log/detail
```

## Label Ladder

When space is tight, reduce labels in this order:

1. Full label: `Memory used`.
2. Short label: `Mem used`.
3. Header carries context: column `Mem`, cell `14.5G`.
4. Stable token: `MEM`.
5. Abbreviation only when domain-obvious: `RSS`, `P95`, `RX`, `TX`.
6. Glyph only if the app already teaches it and text/state remains available elsewhere.

If abbreviation makes the user decode rather than read, undo it.

## A/B Trigger

Create A/B variants when the review finds a real tradeoff:

- More context versus easier scan.
- More columns versus clearer labels.
- More panels versus stronger hierarchy.
- Persistent hints versus more rows.
- Sparkline density versus visual calm.

Do not A/B tiny cosmetic changes. A/B decisions that change comprehension or action speed.

## Critique Output Shape

When critiquing, answer:

```text
Intent:
Question map:
What works:
What breaks:
Surgery:
Revised wireframe:
Clarity-vs-density verdict:
Next validation:
```

Keep critique specific. Point to layout behavior: grouping, alignment, focus, scroll, labels, collapse, live update, and action placement.
