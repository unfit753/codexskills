# btop Teardown

Use this when the user references btop or wants "dense, live, readable, fresh, not cluttered."

## What btop Gets Right

btop feels good because it behaves like an instrument panel. It does not explain itself at length. It trusts structure, rhythm, and live data.

Key moves:

- Stable zones: CPU, memory, disks, network, and process list each own a consistent place.
- Borders as map lines: boxes create spatial memory without becoming the content.
- Right-aligned numbers: values scan vertically, especially percentages, sizes, temperatures, and rates.
- Tiny charts: dotted traces and bars show shape without stealing the screen.
- Layered color: color separates categories and activity, while text still carries meaning.
- Edge controls: menu, preset, filter, sort, and key hints sit on rails and borders.
- Live calm: values change, but the architecture does not.
- Mixed granularity: summary metrics, per-core details, history graphs, and process rows coexist.

## Why It Does Not Feel Cluttered

It is dense, but not random.

- Related values are physically close.
- Labels are short.
- Units are compact.
- Repeated structures create rhythm.
- Empty areas are used as breathing room around high-density clusters.
- Important numbers have consistent alignment.
- The process table gets the largest area because it is the main action surface.

The lesson is not "add more boxes." The lesson is "give every signal a stable address."

## Transferable Rules

For any btop-inspired TUI:

- Make one region clearly dominant.
- Group live metrics by operational meaning, not by implementation source.
- Use micro-visualizations for trend, not decoration.
- Keep controls attached to the region they affect.
- Keep global state in rails.
- Use terse labels and let alignment do explanatory work.
- Make selection and focus unmistakable.
- Let detail emerge through focus, zoom, filter, or drill-down.

## What To Avoid Copying Blindly

Do not copy btop's visual density when:

- The domain is not live enough to need it.
- Users need reading/composition more than scanning.
- The app has destructive actions and needs more confirmation space.
- Data is sparse or uncertain.
- The terminal must work at very small sizes.

Borrow the discipline, not the costume.

## btop-Inspired Design Recipe

1. Choose the dominant object list or live signal.
2. Give it the biggest region.
3. Put global identity and mode in the top rail.
4. Put action hints and selection count in the bottom rail.
5. Put three to five metric clusters around the dominant region.
6. Use tiny charts only where trend changes decisions.
7. Right-align all comparable numbers.
8. Make one accent color own focus.
9. Make warnings readable without color.
10. Define collapse order for smaller terminals.

## Example Translation

For an AI compute station monitor:

- CPU/GPU/RAM panels become model, GPU, queue, and worker panels.
- Process table becomes jobs table.
- Network graph becomes token throughput/history.
- Disk panel becomes model cache/storage.
- Temperature/power become GPU thermals and VRAM.
- Process actions become pause, kill, reprioritize, open logs, copy command.

For a customs audit system:

- CPU/GPU panels become case load, risk bands, deadlines, holds.
- Process table becomes declarations or shipments.
- Network graph becomes incoming case flow over time.
- Detail pane shows selected case facts, anomalies, documents, and audit trail.
- Command mode jumps to case ID, importer, tariff code, risk rule, or document type.

## Critique Lens

When judging a dense TUI, ask:

- Does every group have a clear reason to exist?
- Can the eye find the hot region in under one second?
- Are comparable values aligned?
- Are trend glyphs answering a decision question?
- Is color doing semantic work?
- Does the screen still make sense without color?
- Are controls located near what they control?
- Does live data update in place?
- What gets hidden first when the terminal shrinks?
