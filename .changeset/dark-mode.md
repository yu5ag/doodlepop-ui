---
"@doodlepop-ui/react": minor
"@doodlepop-ui/mcp": minor
---

Add dark surfaces. Where `color-scheme` resolves to dark, fields, menus, dialogs and `paper` cards turn from paper to slate with light outlines and black shadows. Painted parts keep their colors and dark text. Pages that never set `color-scheme` stay light.

If your page uses `color-scheme: light dark` and you want to keep the light surfaces, set `color-scheme: light` on `html`.

New variables: `--dp-slate` for the dark surface, `--dp-chalk` for the text and outlines on it and `--dp-shadow-color` for shadows. `--dp-on-paper` recolors text and outlines on neutral surfaces in both schemes, so `--dp-ink` can stay with the painted parts. DateField follows the color scheme too.

If your app already swaps `--dp-ink` and `--dp-paper` for the dark, remove that override and set `--dp-slate` and `--dp-chalk` instead.
