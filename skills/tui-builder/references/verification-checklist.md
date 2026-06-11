# Verification Checklist

Use before final handoff or when critiquing a TUI layout/screenshot.

## Terminal Sizes

Check at least:

- `80x24`: smallest useful fallback.
- `100x30`: common laptop split.
- `120x36`: comfortable development size.
- `160x48`: wide dashboard size.

Verify:

- No overlapping text.
- No panel with negative or unusable dimensions.
- Focus remains visible.
- Important state remains visible or has an intentional collapse path.
- Tables truncate instead of wrapping unpredictably.
- Footer/header hints do not consume too much vertical space.

## Interaction

Verify:

- Keyboard-only flow works.
- Focus movement is predictable.
- `Esc` cancels or backs out consistently.
- Search/filter mode is visible and reversible.
- Help overlay is contextual and dismissible.
- Destructive actions require confirmation.
- The user can recover from empty/error states.

## Live Data

Verify:

- Refresh does not reset focus, scroll, or selection.
- Rows are keyed by stable identity.
- Active sort/filter is visible.
- Stale data is labeled.
- Error and disconnected states are visible outside logs.
- Logs do not auto-scroll after the user scrolls up.
- High-frequency updates are throttled or coalesced.

## Readability

Verify:

- Numbers align vertically.
- Units are clear but not repeated wastefully.
- Long labels truncate predictably.
- Contrast is acceptable in dark and light terminal themes if supported.
- Color is not the only state channel.
- Bright accents are reserved for focus, urgency, or primary identity.

## Visual Polish

Verify:

- Borders clarify grouping or focus.
- There are not too many equal-weight boxes.
- Empty space is intentional.
- Dense regions have rhythm through alignment and spacing.
- The app has one dominant visual hierarchy, not many competing accents.
- The first screen communicates its purpose in seconds.

## Task Probe

For dense or operational screens, ask three quick questions from the user's point of view:

- What needs attention right now?
- What is selected and what scope am I in?
- What action can I take next?

If the screen cannot answer those without explanation, improve hierarchy before adding more data.

## Implementation Smoke Checks

Prefer framework-native test tools where available.

For any implementation, try to run:

- Formatter/linter if the repo has one.
- Unit tests if present.
- A manual launch.
- Resize checks.
- A basic keyboard path.
- A live-data or fake-data refresh path.

If real terminal automation is available, capture screenshots or logs at multiple sizes and inspect them before final handoff.
