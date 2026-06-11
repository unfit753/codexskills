# TUI Design Principles

Use these principles when designing, implementing, or critiquing terminal user interfaces.

## Terminal-First Medium

A terminal UI is made of cells, keyboard input, limited color, and constrained geometry. Its strength is not visual abundance; it is density, speed, composability, remote friendliness, and low context switching.

Design for:

- Stable spatial memory.
- Keyboard flow first, mouse optional.
- High information scent in a small area.
- Fast updates without visual churn.
- Direct manipulation of domain objects: rows, panes, resources, jobs, files, requests, commits.

Avoid:

- Web-app metaphors that waste space.
- Marketing copy inside the app.
- Large empty hero regions.
- Equal-weight boxes everywhere.
- Decorative borders, gradients, or ASCII art that competes with data.

## Density Budget

Every item must earn its cells. Classify data before drawing UI:

- Always visible: identity, primary metrics, current selection, live status, active filters, risky state.
- Visible on focus: secondary metrics, descriptions, previews, action hints.
- Collapsible: side panels, logs, charts, metadata.
- Searchable: large resource lists, historical events, command lists.
- Help-only: rare shortcuts, explanatory text, advanced actions.
- Omitted: anything not useful during the core task.

Good density feels like a cockpit: many signals, but a clear priority order.

Bad density feels like compression: smaller labels, tighter columns, more abbreviations, and less confidence. Do not trade away clarity just to fit one more column or panel.

Use the clarity floor:

- The hot region is obvious within one second.
- Current focus, mode, filter, and selection are visible.
- Primary values have readable labels or unmistakable context.
- Comparable numbers align.
- At least one calm area gives the eye a place to rest.
- The layout still makes sense without color.
- The user can explain what changed after a live update.

Only compress above that floor. If the floor breaks, remove data, collapse panels, or add a detail view instead of squeezing harder.

## Layout Hierarchy

Prefer a few strong regions over many equal regions.

- Put global context in a thin top or bottom rail.
- Put the main object list/table where the eye lands first.
- Put details near the selection, usually right or bottom.
- Put logs/events in a scrollable region with a clear timestamp or severity rhythm.
- Keep destructive action hints away from casual navigation hints.

Use borders as structure, not decoration. A border should clarify grouping, focus, or risk. If neighboring whitespace or alignment already communicates grouping, skip the border.

## Tables And Numbers

Tables are the core primitive for many TUIs.

- Align labels left and numbers right.
- Use fixed-width status tokens where possible: `OK`, `WARN`, `ERR`, `PEND`, `RUN`.
- Keep column order stable.
- Truncate long text with predictable ellipses.
- Move overflow into a detail pane.
- Avoid wrapping rows unless the table is specifically for reading prose.
- Keep sort/filter state visible.
- Preserve row identity during live refreshes.

For metrics, show value plus shape when useful:

- Current value for immediate state.
- Sparkline or tiny bar for trend.
- Delta marker for recent change.
- Age/staleness for data confidence.

## Color And Emphasis

Use color as a second channel, never the only channel.

Good uses:

- Focus and active mode.
- Category grouping.
- Severity.
- Data freshness.
- Positive/negative deltas.
- Selected rows.

Bad uses:

- Rainbow decoration.
- Multiple bright accents competing for attention.
- Critical states conveyed only by red/green.
- Low-contrast dim text for important data.

Reserve the brightest color for the current focus or the most urgent state.

## Navigation State

The user should always know:

- Where they are.
- What is selected.
- What mode they are in.
- What filter/search/sort is active.
- How to get back.
- What actions are available now.

Use a consistent grammar:

- `Tab` or arrow keys move focus between panes.
- `j/k` or arrows move rows where vim-like behavior fits the audience.
- `/` enters filter/search.
- `:` enters command/jump mode for resource-heavy apps.
- `?` opens contextual help.
- `Esc` backs out or cancels, consistently.
- `Enter` opens, expands, or confirms the selected object.

Do not make users memorize the whole app up front. Show a terse contextual footer and a richer help overlay.

## Live Data

Live TUIs fail when updates destroy orientation.

Define:

- Refresh cadence.
- Row identity key.
- Sort stability rule.
- Stale data threshold.
- Loading, empty, error, disconnected, and permission states.
- Backpressure behavior when updates arrive faster than rendering.

Prefer:

- Update values in place.
- Highlight changed cells briefly.
- Keep focus pinned to an object, not a row index.
- Show "last updated" or age when data can go stale.
- Pause auto-scroll when the user manually scrolls logs.

Avoid:

- Re-sorting every tick while the user is navigating.
- Rebuilding the whole table and resetting scroll/focus.
- Changing panel size because a value got longer.
- Hiding errors in logs only.

## Responsive Terminal Layout

Design explicit collapse rules:

- Wide: overview, table, detail, logs can all coexist.
- Medium: combine detail/logs into tabs or stack panes.
- Narrow: prioritize list/table and focused detail; hide charts first.
- Short: reduce rails, collapse help hints, keep selection and status visible.

Minimum sizes should be honest. If the app needs `100x30`, say so and provide a useful fallback below that size.

## Fresh Without Clutter

Freshness comes from confidence and rhythm, not decoration.

Use:

- Strong alignment.
- Intentional accent color.
- Tight labels.
- Small sparklines/bars.
- Meaningful empty states.
- Fast keyboard response.
- Smooth but subtle delta feedback.

Cut:

- Redundant labels.
- Excess borders.
- Repeated units in every cell when a header can carry the unit.
- Full sentences in persistent chrome.
- Icons that require a patched font unless the project already depends on one.

## Density Ladder

When a design feels too large, climb this ladder in order:

1. Remove duplicate labels and repeated units.
2. Align and group related values.
3. Move secondary content to focus/detail panes.
4. Collapse rare controls into help or command mode.
5. Replace large charts with sparklines only where trend matters.
6. Abbreviate labels only after the surrounding context makes them obvious.
7. Reduce padding last.

Never start by shrinking everything.
