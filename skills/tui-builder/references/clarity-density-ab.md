# Clarity And Density A/B Testing

Use this when a TUI starts interpreting "better" as "more compact." Dense is good only when it improves comprehension, speed, or confidence.

## Core Rule

Make at least two variants when density is a major design pressure:

- A: readable baseline. Give the data enough room, use clear labels, and make hierarchy obvious.
- B: dense challenger. Remove or compress only what creates useful additional context.

Do not let B win because it is smaller. B wins only if it preserves the clarity floor and helps the user decide or act faster.

## Task Probe

When possible, compare variants with task questions instead of taste alone. The questions should be answerable from the screen.

Use three to five prompts:

```text
1. What needs attention right now?
2. What object is selected?
3. What changed most recently?
4. What action would you take next?
5. Is the data fresh, stale, loading, or broken?
```

For each variant, record:

- Time to answer.
- Wrong or uncertain answers.
- Where the eye has to travel.
- Whether the user needs labels explained.
- Whether the next action is obvious.

A denser variant that wins the scorecard but loses the task probe does not win.

## Clarity Floor

A variant fails if any of these break:

- The hot region is obvious within one second.
- Current focus, mode, selection, sort, and active filter are visible.
- Primary labels are readable or obvious from stable context.
- Comparable numbers align.
- Destructive actions are visually and interactionally separated.
- Live updates do not change layout geometry.
- The design works without color as the only state signal.
- `80x24` keeps the core task possible, even if secondary panes collapse.

## A/B Scorecard

Score each variant `1-5`.

```text
Variant: A readable baseline
Scan speed:          1 2 3 4 5
Decision confidence: 1 2 3 4 5
Context retained:    1 2 3 4 5
Keyboard flow:       1 2 3 4 5
Resize survival:     1 2 3 4 5
Visual calm:         1 2 3 4 5
Risk visibility:     1 2 3 4 5
Total:
Verdict:
```

Definitions:

- Scan speed: how quickly the eye finds the main object or problem.
- Decision confidence: whether labels, units, and state are clear enough to act.
- Context retained: useful surrounding information that remains visible.
- Keyboard flow: shortest path from seeing to acting.
- Resize survival: how well the layout degrades.
- Visual calm: whether the user can read under pressure.
- Risk visibility: whether stale/error/destructive states are obvious.

## What To Compare

Compare meaningful tradeoffs, not cosmetic tweaks:

- More columns versus clearer row labels.
- More panels versus stronger hierarchy.
- Abbreviated labels versus explicit labels.
- Sparkline wall versus fewer larger trends.
- Persistent footer hints versus more data rows.
- Side detail pane versus bottom detail pane.
- Dense cockpit versus calm ledger.

## Winning Rules

A denser variant wins when:

- It keeps all clarity-floor checks.
- It reveals useful context that changes decisions.
- It does not slow down target finding.
- It does not require decoding new abbreviations.
- It improves the killer interaction.

A readable variant wins when:

- The dense version requires explanation.
- The dense version hides mode, focus, filter, or risk.
- The dense version makes live updates harder to track.
- The dense version only "looks more TUI" without helping the task.

## Output Format

When presenting A/B results, use:

```text
Intent:
Killer interaction:
Task probe:

Variant A - readable baseline:
[wireframe]

Variant B - dense challenger:
[wireframe]

Scorecard:
Metric                A   B
Scan speed            4   3
Decision confidence   5   3
Context retained      3   5
Keyboard flow         4   4
Resize survival       4   2
Visual calm           5   2
Risk visibility       4   4

Verdict:
Choose A, then borrow B's compact status rail. B adds context but makes the primary table slower to read.
```

## Common Fixes For Over-Compact Designs

- Restore labels for primary metrics.
- Convert a cramped panel into focus/detail content.
- Merge related micro-panels into one grouped region.
- Drop rarely used columns and make them searchable or visible on focus.
- Replace shortcut-heavy footers with contextual help.
- Keep one calm area around the hot region.
- Add row spacing or separators only where they improve scanning.
- Use progressive disclosure instead of abbreviation soup.
