# Framework Selection

Choose the framework that matches the repository, language, distribution needs, and UI complexity. Prefer the existing project stack when one exists.

## Quick Decision

Use Textual when:

- The project is Python.
- The app benefits from rich widgets, CSS-like styling, reactive state, async workers, or testable high-level UI.
- The target user can install Python packages or the app is distributed with Python tooling.

Use Bubble Tea when:

- The project is Go.
- A small fast binary matters.
- The app fits Elm-style model/update/view architecture.
- Existing Charm components such as Bubbles, Lip Gloss, or Huh are useful.

Use Ratatui when:

- The project is Rust.
- Performance, explicit layout, native distribution, or systems integration matters.
- The team is comfortable owning event loops and layout details.

Use lower-level libraries only when:

- The existing project already uses curses/ncurses/urwid/terminal.gui/etc.
- The app requires unusual terminal behavior not covered by a higher-level framework.
- Dependency policy blocks a modern framework.

## Textual Notes

Official layout guide: https://textual.textualize.io/how-to/design-a-layout/

Useful concepts:

- Sketch the terminal first.
- Work outside-in: screen, rails, major regions, then widgets.
- Use docks for fixed header/footer/sidebar.
- Use flexible units for adaptive areas.
- Use scroll containers for overflow.
- Use workers for blocking or slow operations.
- Use built-in widgets before custom drawing.

Implementation bias:

- Keep CSS concise and named by purpose.
- Use reactive state for selected object, active view, filters, and live status.
- Keep data loading separate from render widgets.
- Test with Textual pilot when interactions matter.

## Bubble Tea Notes

Official repository: https://github.com/charmbracelet/bubbletea
Components: https://github.com/charmbracelet/bubbles

Useful concepts:

- Model stores app state.
- Update handles messages/events and returns commands.
- View renders the current state.
- Commands perform async work and send messages back.
- Bubbles provides common components: table, list, viewport, paginator, progress, spinner, file picker, text input, help.
- Lip Gloss handles styling and layout.

Implementation bias:

- Keep model fields explicit.
- Give each pane/component its own state when focus, scroll, or selection differs.
- Avoid logging to stdout while the app owns the screen; log to a file if needed.
- Use stable message types for live updates.
- Keep view rendering deterministic and side-effect free.

## Ratatui Notes

Official layout docs: https://ratatui.rs/concepts/layout/

Useful concepts:

- Split terminal rectangles with constraints.
- Combine fixed `Length`, responsive `Percentage`/`Ratio`, minimums, maximums, and fill behavior.
- Use nested layouts for complex regions.
- Use stateful widgets for selection/scroll.
- Pair with Crossterm or another backend for input/events.

Implementation bias:

- Centralize layout calculation.
- Define collapse breakpoints explicitly.
- Keep rendering pure: state in app model, draw from model.
- Use stable IDs for live tables.
- Avoid excessive custom widgets until built-ins are exhausted.

## Shared Implementation Rules

- Start with a minimal vertical slice.
- Keep a single source of truth for focus, active mode, selection, filters, and sort.
- Separate data acquisition from view rendering.
- Treat resize as a first-class event.
- Preserve focus and scroll across refresh.
- Use framework-native widgets for table/list/viewport/help where possible.
- Add a debug mode that does not write over the TUI screen.

## Data And Event Loop

For live data, design these before code:

- Poll or subscription source.
- Refresh interval.
- Cancellation/shutdown path.
- Error propagation.
- Stale data threshold.
- Render throttle if updates are frequent.
- Row/object identity.
- Sort stability while focused.

For user input, design:

- Global bindings.
- Pane-local bindings.
- Mode-specific bindings.
- Help overlay content.
- Confirmation flow for risky actions.

## Terminal Compatibility

Account for:

- Truecolor vs 256-color terminals.
- Unicode glyph availability.
- Patched font assumptions.
- SSH/remote latency.
- Copy/paste behavior.
- Alternate screen support.
- Small terminal fallback.
- Screen reader or no-color needs when relevant.
