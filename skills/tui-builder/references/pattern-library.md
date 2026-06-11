# TUI Pattern Library

Use these patterns as building blocks. Combine only what the task needs.

## Cockpit

Use for live monitoring, operations, and system state.

Structure:

- Thin status rail with identity, target, connection, refresh age, and mode.
- Metric panels for primary signals.
- Main table or event stream.
- Detail/log pane for selected item.

Rules:

- Keep metrics stable in position.
- Use sparklines or micro-bars rather than huge charts.
- Highlight deltas briefly.
- Make stale/disconnected states impossible to miss.

## Master-Detail

Use for resources, files, commits, jobs, requests, issues, pods, containers, and records.

Structure:

- Master list/table on left or top.
- Detail pane on right or bottom.
- Optional action rail/footer.

Rules:

- Focus follows the selected object.
- Details update without moving the master list.
- Long fields belong in detail, not table columns.
- Empty selection should show useful context, not filler text.

## Command Mode

Use for apps with many resources, views, actions, or jumps.

Structure:

- `:` opens a command prompt.
- Commands filter as the user types.
- Results include aliases and short descriptions.
- `Esc` cancels, `Enter` runs.

Good commands:

- Jump to view: `pods`, `logs`, `jobs`, `branches`.
- Change scope: `namespace`, `project`, `host`.
- Run action: `restart`, `scale`, `checkout`.

## Search And Filter Mode

Use `/` for narrowing the current view.

Rules:

- Show the active query persistently.
- Highlight matches if the framework makes it cheap.
- Preserve current selection where possible.
- Make `Esc` exit search without losing the current view.
- Provide a clear "no results" state with the active query visible.

## Focus Zoom

Use when a dense dashboard has one panel that sometimes needs the whole screen.

Rules:

- `f`, `z`, or `Enter` can expand the focused pane.
- Show a visible zoom indicator.
- Preserve scroll position and selection when zooming in/out.
- Keep a return path in the footer.

## Live Table

Use for processes, jobs, containers, requests, alerts, PRs, or resources.

Rules:

- Key rows by stable ID.
- Avoid row jumping while focused.
- Show active sort column.
- Use fixed-width status tokens.
- Put high-cardinality text late in the row.
- Offer filter/search before adding many columns.
- Use a detail pane for JSON/YAML/metadata.

## Sparkline Wall

Use for many small trends: CPU cores, queues, hosts, disks, endpoints.

Rules:

- Keep each sparkline tiny and aligned.
- Label groups, not every glyph.
- Use one accent per category.
- Provide current value next to shape.
- Avoid axes unless scale interpretation matters.

## Status Rail

Use for persistent context.

Content candidates:

- App name or current view.
- Scope: repo, cluster, namespace, host, account.
- Active mode.
- Connection state.
- Refresh age.
- Active filter/sort.
- Short action hints.

Keep rails short. A rail is not a manual.

## Help Overlay

Use for discoverability without permanent clutter.

Rules:

- `?` opens contextual help.
- Group shortcuts by current pane/action type.
- Show destructive actions separately.
- Keep the overlay dismissible with `Esc` and `?`.
- Include current mode-specific shortcuts first.

## Safe Action Flow

Use for delete, kill, terminate, overwrite, deploy, force push, restart, or irreversible changes.

Rules:

- Show target identity in confirmation.
- Require a deliberate key or typed token for destructive actions.
- Keep normal navigation keys non-destructive.
- Show result state after action.
- Avoid ambiguous labels such as "apply" for risky operations.

## Log/Event Viewer

Use for live streams and historical events.

Rules:

- Timestamp and severity should scan vertically.
- Auto-scroll only while the user is at the bottom.
- Pause or pin when the user scrolls up.
- Provide filter by text/severity/source.
- Preserve context lines around matches where possible.

## Empty/Error/Loading States

Good TUIs do not go blank.

- Loading: show what is loading and from where.
- Empty: show scope and active filters.
- Error: show failure, next action, and whether data is stale.
- Permission denied: show missing capability and read-only fallback if possible.
- Offline: keep cached data visibly marked as stale if available.
