# herdr-copied

A [Herdr](https://herdr.dev) mod: when you highlight text in a terminal, Herdr copies it, and a small "✓ Copied" pill pops up beside the pointer for a moment. The keyboard stays with the terminal.

![The Copied pill](preview.png)

## Install

Ask your agent in Herdr to add `https://github.com/ascendedent/herdr-copied`, or by hand:

```sh
cp -r mods/copied ~/.config/herdr-app/mods/
```

Then put one zero-size block for it in a layout of your own (Herdr's shipped layouts are read-only: `herdr-app do layout.clone '{"name":"main","as":"mine"}'` makes one). Add it to the `children` of a container that is always on screen and has no `divider`, such as `work-bottom` in a clone of `main`:

```json
{ "id": "copied-watch", "type": "block", "size": { "px": 0 }, "content": { "mod": "copied" } }
```

Delete the block and the folder to remove it.

## Limits

- Mods get no event when Herdr copies, so the pill shows once a selection has stopped changing for 0.6 s. A drag held still that long shows it early; a selection made with `terminal.select` shows it without a copy.
- It assumes Herdr's `copy_on_select` is on (the default).
- Programs that take the mouse (Claude Code's fullscreen mode, for one) do their own selecting: no pill there.

Apache License 2.0.
