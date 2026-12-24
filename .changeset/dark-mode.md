---
"@doodlepop-ui/react": minor
"@doodlepop-ui/mcp": minor
---

Add dark surfaces. Where `color-scheme` resolves to dark, fields, menus, dialogs and `paper` cards turn from paper to slate with light outlines and black shadows. Painted parts keep their colors and dark text. Pages that never set `color-scheme` stay light.

If your page uses `color-scheme: light dark` and you want to keep the light surfaces, set `color-scheme: light` on `html`.

New variables: `--dp-slate` for the dark surface, `--dp-on-paper` for text and outlines on neutral surfaces and `--dp-shadow-color` for shadows. `--dp-ink` now only colors text and outlines on paint once `--dp-on-paper` is set. DateField follows the color scheme too.
