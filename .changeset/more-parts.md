---
"@doodlepop-ui/react": minor
"@doodlepop-ui/mcp": minor
---

Add eight components: Skeleton, Spinner, Stepper, Table, SortableList, Keypad, Band and FieldRow.

Existing components gain new options.

- Select shows its label with `hideLabel={false}` and accepts `error`, `icon` and `rootProps`. Its items accept an icon and a tone.
- NumberField shows its label with `hideLabel={false}` and accepts `error`.
- Dialog and Drawer accept `tone`, and `initialFocus` and `finalFocus` accept a function. A dialog opened from a drawer now dims the drawer below it.
- Button, IconButton and Fab accept `loading`. IconButton has a `ghost` variant.
- Fab moves with `--dp-fab-bottom` and `--dp-fab-side`, and `extended` accepts a breakpoint.
- SideMenu accepts `labelVisibility="fit"` and names icons with hidden labels in a tooltip.
- DateField accepts `icon`. ListRow accepts `align`, follows `--dp-divider` and skips empty slots.
- BottomNav keeps the active label on one line, and SegmentedControl gives up its side padding before a label wraps.

Japanese text now falls back to Hiragino Sans or Noto Sans JP, which have the bold weights the components use.
