# Wireframe Template

Use this notation before implementing a non-trivial TUI. Keep wireframes plain ASCII unless the user specifically wants styled output.

When compactness is a meaningful tradeoff, pair this with `clarity-density-ab.md` and produce at least two variants: a readable baseline and a dense challenger.

## Annotation Legend

- `[F]`: focused region or selected item.
- `{scroll-y}`: vertical scroll region.
- `{scroll-x}`: horizontal scroll region.
- `{fixed}`: fixed header/footer/rail.
- `{live}`: live updating region.
- `{detail}`: detail pane tied to current selection.
- `{collapse first}`: region that disappears first as space shrinks.
- `...`: truncated content.
- `>`: selected row.
- `!`: warning/error state.

## Required Notes Beside A Wireframe

For each wireframe, state:

- Target size, such as `80x24`.
- Fixed regions.
- Scroll regions.
- Focus order.
- Collapse behavior.
- Truncation rules.
- Live-update behavior.

## 80x24 Cockpit Template

```text
80x24
+ view: jobs  scope: local  filter: gpu  refresh: 2s  age: 0.4s {fixed}
+------------------------------------------------------------------------------+
| QUEUE [F] {live}        | GPU {live}              | HOST {collapse first}     |
| RUN  04  PEND 12  ERR 1 | load 78%  mem 19/24G   | cpu 42%  ram 61%         |
| wait p50 01:12 p95 8:44 | temp 67C  power 212W   | net 34M/s down 8M/s up   |
+-------------------------+-------------------------+--------------------------+
| JOBS {scroll-y live}                                                        |
| > RUN  llama-70b-q4     gpu0  78%  19G  00:13:42  tok/s 41.2  user         |
|   RUN  embed-batch      gpu0  12%   3G  00:02:10  tok/s  9.8  user         |
| ! ERR  mistral-test     gpu1   0%   0G  exit 137  00:00:18  ci            |
|   PEND codex-eval       any    --   --  queued    wait 01:12 user         |
|   PEND api-smoke        any    --   --  queued    wait 02:44 ci           |
+------------------------------------------------------------------------------+
| DETAILS {detail scroll-y}                                                    |
| llama-70b-q4  id=j_1842  model=/models/llama  prompt=bench.md               |
| last event: loaded shard 32/40                                               |
+------------------------------------------------------------------------------+
| tab focus  / filter  : command  enter zoom  k kill  ? help  q quit {fixed}   |
+------------------------------------------------------------------------------+
```

Notes:

- Focus order: queue metrics -> jobs table -> details.
- Table rows are keyed by job id, not row index.
- `HOST` collapses first below 100 columns.
- Long model/prompt values truncate in table and expand in details.
- Error row uses `!` plus color, not color alone.

## 120x36 Master-Detail Template

```text
120x36
+ repo: app  branch: main  view: commits  sort: date desc  filter: none  age: live {fixed}
+-------------------------------+--------------------------------------------------------------+--------------------------+
| COMMITS [F] {scroll-y}        | DIFF {detail scroll-y}                                      | STATUS {live}            |
| > a83f2c1 Fix TUI resize      | src/ui/layout.rs                                            | checks  8 ok  1 fail     |
|   9bd1110 Add job filter      | @@ -40,7 +40,9 @@                                           | tests   failed 2m ago    |
|   77de090 Wire help overlay   | - area = frame.size();                                      | author  user             |
|   31ac444 Update docs         | + area = frame.area();                                      | files   4 changed        |
|                               | + layout = responsive_layout(area);                         |                          |
|                               |                                                              | ACTIONS                  |
|                               |                                                              | enter open               |
|                               |                                                              | s stage                  |
|                               |                                                              | r reword                 |
|                               |                                                              | x reset...               |
+-------------------------------+--------------------------------------------------------------+--------------------------+
| LOG {scroll-y live collapse first}                                                                       |
| 20:41:14 check started: cargo test                                                                        |
| 20:41:22 fail: resize_keeps_focus                                                                         |
+----------------------------------------------------------------------------------------------------------+
| tab/shift-tab pane  j/k move  / filter  : command  enter open  z zoom  ? help  q quit {fixed}             |
+----------------------------------------------------------------------------------------------------------+
```

Notes:

- Wide layout keeps list, detail, status, and log visible.
- Below 100 columns, collapse `STATUS` into a tab in the detail pane.
- Below 28 rows, collapse `LOG` first.
- Destructive `x reset` requires confirmation.

## Critique Prompt Template

When critiquing a screenshot or existing layout, answer in this order:

1. What the layout is trying to be.
2. What currently scans well.
3. Where orientation, density, or hierarchy breaks.
4. What to remove, merge, collapse, or promote.
5. A revised wireframe.
6. Resize and live-data risks.

Keep the critique grounded in visible behavior: alignment, focus, grouping, contrast, truncation, scroll regions, and mode state.
