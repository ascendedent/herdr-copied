// copied: a small "✓ Copied" pill beside the pointer when Herdr copies a mouse selection.
// One copy sits docked and draws nothing: it watches the focused terminal's selection.
// The pill is this same mod, opened as a window overlay with props { pill: true }.

import { View, div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { props, focused, openOverlay, closeOverlay, theme, checking } from "herdr";

// Mods get no copy event: Herdr copies on mouse release, so treat a selection that
// has stopped changing for SETTLE ms as copied.
// shortcut: a drag held still that long shows the pill early, and a selection made with
// terminal.select shows it without a copy; swap for a copy event if Herdr gets one.
const SETTLE = 600;
const SHOWN = 900;

export default class Copied extends View {
  init(_props, cx) {
    this.pill = Boolean(props()?.pill);
    if (this.pill) {
      if (!checking()) cx.timer.after(SHOWN, () => closeOverlay(props().overlay));
      return;
    }
    this.key = null;
    this.timer = null;
    this.seen = new Set();
  }

  watch(cx) {
    const f = focused(), s = f?.selection;
    const key = s && (s.start.row !== s.end.row || s.start.col !== s.end.col) ? JSON.stringify([f.terminal, s]) : null;
    if (key === this.key) return;
    this.key = key;
    this.timer?.cancel();
    // a selection already announced comes back when its terminal is focused again: say nothing then
    if (!key || this.seen.has(key) || checking()) return;
    this.timer = cx.timer.after(SETTLE, () => {
      if (this.key !== key) return;
      this.seen.add(key);
      // a "window" overlay leaves the keyboard with the terminal (a popup takes it, and opens at the last press)
      const m = window.mouse_position();
      openOverlay({ mod: "copied", props: { pill: true }, kind: "window", frame: "none", width: 76, height: 24, at: { x: m.x + 10, y: m.y + 14 } });
    });
  }

  render(cx) {
    if (!this.pill) {
      this.watch(cx);
      return div();
    }
    const t = theme();
    return h_flex().size_full().items_center().justify_center().gap(5).rounded(6)
      .bg(t.raised).border_1().border_color(t.border)
      .child(div().text_size(11).text_color(t.done).child("✓"))
      .child(div().text_size(11).text_color(t.foreground).child("Copied"));
  }
}
