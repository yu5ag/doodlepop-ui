# @doodlepop-ui/react

## 0.3.0

### Minor Changes

- 3631181: Add dark surfaces. Where `color-scheme` resolves to dark, fields, menus, dialogs and `paper` cards turn from paper to slate with light outlines and black shadows. Painted parts keep their colors and dark text. Pages that never set `color-scheme` stay light.
  
  If your page uses `color-scheme: light dark` and you want to keep the light surfaces, set `color-scheme: light` on `html`.
  
  New variables: `--dp-slate` for the dark surface, `--dp-chalk` for the text and outlines on it and `--dp-shadow-color` for shadows. `--dp-on-paper` recolors text and outlines on neutral surfaces in both schemes, so `--dp-ink` can stay with the painted parts. DateField follows the color scheme too.
  
  If your app already swaps `--dp-ink` and `--dp-paper` for the dark, remove that override and set `--dp-slate` and `--dp-chalk` instead.
- 68a9a1a: Add eight components: Skeleton, Spinner, Stepper, Table, SortableList, Keypad, Band and FieldRow.
  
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

## 0.2.0

### Minor Changes

- d70625f: Add ToastProvider with the useToast hook, SegmentedControl, ListRow, DateField, TextArea, IconButton and Fab.

## 0.1.2

### Patch Changes

- Ship the changes on rc through 92cf5af.

## 0.1.1

### Patch Changes

- 4a6a492: Keep the gallery, colors and examples in sync with the system theme without reloading the page. Manual theme previews last until the next system change or reload.
  
  Adapt transparent control labels and validation messages to the host color scheme while retaining the contrast of painted surfaces.
