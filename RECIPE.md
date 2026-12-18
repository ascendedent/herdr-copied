# Copied pill

A "✓ Copied" pill beside the pointer when Herdr copies a mouse selection in a terminal.

![The Copied pill](preview.png)

## What you see

- After you drag-select text in a terminal (Herdr copies on release), a pill appears 10px right and 14px below the pointer: 76×24px, 6px radius, the theme's `raised` background with a 1px `border`, a `done`-colored ✓ and "Copied" in `foreground`, both 11px.
## How it behaves

- It closes after 0.9 s. It does not take the keyboard: typing goes on into the terminal.
- One pill per selection: focusing a terminal whose selection was already announced shows nothing.

## Built from

- `mods/copied` (`place: none`) runs as a zero-size block in the layout. It reads `focused().selection`; when a selection spanning more than one cell stops changing for 600 ms, it opens itself with `props: { pill: true }` as a `window` overlay (`frame: none`) at `window.mouse_position()`. A `popup` would take the keyboard and open at the last mouse press.
- The block goes in an always-shown container without a divider (`work-bottom` in a clone of Herdr's `main`), so nothing on screen changes.
