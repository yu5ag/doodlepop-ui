# @doodlepop-ui/react

[Playground](https://yu5ag.github.io/doodlepop-ui/) · [Examples](https://yu5ag.github.io/doodlepop-ui/examples.html) · [GitHub](https://github.com/yu5ag/doodlepop-ui)

Doodlepop UI provides 34 illustrated components for React 19 and React DOM 19. The interactive controls use Base UI. Install the package and import its CSS once at your app entry.

```sh
npm install @doodlepop-ui/react
```

```tsx
import { useState } from 'react'
import { Button, Card, Switch, TextField } from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'

export function Preferences() {
  const [enabled, setEnabled] = useState(true)
  return (
    <Card tone="ink" style={{ display: 'grid', gap: 16, '--dp-radius': '16px' }}>
      <TextField label="Email" type="email" inputProps={{ autoComplete: 'email' }} />
      <Switch label="Updates" checked={enabled} onCheckedChange={setEnabled} tone="sky" />
      <Button tone="lemon" shape="pill" onClick={() => setEnabled(false)}>Mute</Button>
    </Card>
  )
}
```

## Customization

- Every component supports className, style, id, ref and native attributes on its documented target. For TextField, TextArea, DateField, PasswordField and SearchField, className styles the wrapper and ref and style target the input. Use rootProps for the wrapper and inputProps for the input.
- For Switch and Checkbox, ref targets the control and rootProps styles the wrapping label. Both id and inputRef target the form input. On NumberField, id and inputProps.ref target the editable input.
- Select forwards native props to the trigger. Use triggerProps and popupProps for more control. The other overlays forward native props to the popup. Pass portalContainer to use a local theme.
- Wrap the app in one ToastProvider and call useToast inside it to add, update or close messages.
- Use value with onValueChange or defaultValue for uncontrolled state. Tabs and Select can report null. Use checked for checkboxes and switches, pressed for toggles, and open for overlays.
- The stylesheet includes the component fonts. Override --dp-ink, --dp-paper, --dp-lemon, --dp-pink, --dp-mint, --dp-sky, --dp-lilac, --dp-peach, --dp-line, --dp-shadow, --dp-radius, --dp-font and --dp-display on a container. Use length units for size tokens.
- Set `color-scheme: light dark` on a surface that follows the system. Browsers with `light-dark()` support update transparent controls and validation messages as the scheme changes. Fixed light or dark surfaces can set `color-scheme: light` or `color-scheme: dark`. Override `--dp-text` and `--dp-error-text` to choose specific colors.

The package exports ESM, TypeScript declarations, and styles.css. Use the companion @doodlepop-ui/mcp server to look up types, defaults, examples and shadcn items.

MIT. Font notices are included in styles.css.
