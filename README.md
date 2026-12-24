<h1 align="center">
  <img src="docs/images/doodlepop.png" alt="Doodlepop UI — Hand-drawn React components" width="100%">
</h1>

<p align="center">
  <a href="#get-started"><img src="docs/images/link-start.png" width="137" alt="Get started"></a>
  <a href="#component-directory"><img src="docs/images/link-components.png" width="144" alt="Components"></a>
  <a href="#themes"><img src="docs/images/link-colors.png" width="105" alt="Colors"></a>
  <a href="#example-screens"><img src="docs/images/link-examples.png" width="125" alt="Examples"></a>
  <a href="#contributing"><img src="docs/images/link-contribute.png" width="133" alt="Contribute"></a>
</p>

<p align="center">
  <strong>42 components · 8 colors · 6 examples</strong><br>
  <a href="https://yu5ag.github.io/doodlepop-ui/">Live playground</a> · <a href="#use-the-react-package">React 19</a> · Base UI · <a href="#copy-source-with-shadcn">shadcn</a> · <a href="#look-up-components-with-mcp">MCP</a> · <a href="LICENSE">MIT</a>
</p>

## Get started

Flip a switch to make it smile, drag a star to change the volume, or build a sticker shop. Doodlepop UI pairs hand-drawn details with Base UI's keyboard and focus behavior.

[Try the components](https://yu5ag.github.io/doodlepop-ui/) · [Explore the colors](https://yu5ag.github.io/doodlepop-ui/colors.html) · [Open the examples](https://yu5ag.github.io/doodlepop-ui/examples.html)

In an app with React 19 and React DOM 19, install the library and [import its stylesheet](#use-the-react-package).

```sh
npm install @doodlepop-ui/react
```

To run the gallery locally, use Node.js 22.13 or newer and pnpm 11 in this repository.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Open `dist/site/index.html` and press <kbd>/</kbd> to find a component. Choose <kbd>&lt;/&gt;</kbd> on **Button**, then try a new color, shape or size. The Playground updates the JSX as you go.

<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/playground.png">
  <img src="docs/images/playground.gif" width="100%" alt="Changing a Button from a yellow pill to a large, rounded blue button updates the preview and JSX.">
</picture>
</p>

<details>
<summary><strong>Explore the five reference tabs</strong></summary>

| Tab | What you can do |
| --- | --- |
| Playground | Change settings, try the component and copy the resulting JSX. |
| Props | Find the target element, supported props, required values and defaults. |
| React | Copy a minimal example or a controlled example where available. |
| Types | Inspect the full TypeScript declaration. |
| shadcn | Copy the command and import paths for the source version. |

</details>

## Component directory

![Six Doodlepop components. Animal avatars, a star slider, badges, a number field, bottom navigation and checkboxes.](docs/images/components.png)

Browse the [component source](packages/react/src) or the [gallery examples](playground/demos.tsx). The React package, shadcn registry, MCP server and Playground share the same implementation and types.

| Category | Components |
| --- | --- |
| Navigation | BottomNav, SideMenu, Drawer, DropdownMenu, Pagination, Stepper |
| Actions | Button, IconButton, Fab, Toggle |
| Inputs | Switch, Slider, Checkbox, TextField, TextArea, NumberField, DateField, Select, RadioGroup, SegmentedControl, SearchField, PasswordField, SortableList, Keypad |
| Display | Avatar, Badge, Card, ListRow, StatCard, Table |
| Feedback | Progress, Dialog, Tooltip, Alert, ToastProvider, EmptyState, Spinner, Skeleton |
| Layout | Tabs, Accordion, Band, FieldRow |

## Use the React package

Use the [React package](packages/react/README.md) with React 19. Import the stylesheet once at the app entry.

```tsx
import { Avatar, Button, Card, Dialog, Slider, Switch } from '@doodlepop-ui/react'
import '@doodlepop-ui/react/styles.css'

export function SoundSettings() {
  return (
    <Card tone="mint" style={{ display: 'grid', gap: 16 }}>
      <Avatar name="Mochi" portrait="cat" tone="sky" />
      <Dialog title="Sound" closeLabel="Close"
        trigger={<Button tone="lemon" shape="pill">Open settings</Button>}>
        <Switch label="Sound effects" defaultChecked />
        <Slider label="Volume" defaultValue={65} />
      </Dialog>
    </Card>
  )
}
```

## Example screens

![A shop dashboard with weekly sales, top stickers and a side menu beside the mobile login screen.](docs/images/screens.png)

Open **Examples** in the gallery or load `dist/site/examples.html` directly. Pick a screen below to read its source.

| Screen | Try it |
| --- | --- |
| [Dashboard](playground/dashboard.tsx) | Switch weeks, pick a day in the chart, search orders and inspect sales. |
| [Login](playground/account.tsx) | Sign in with the demo account, toggle password visibility, try a validation error and sign out. |
| [Shop](playground/shop.tsx) | Browse six stickers, change quantities, remove items and complete a demo order. |
| [Inbox](playground/inbox.tsx) | Search contacts, keep separate drafts, send a local message and mute a thread. |
| [Profile](playground/account.tsx) | Edit an avatar or bio, change notifications, save and reset. |
| [Picnic](playground/demos.tsx) | Add supplies, track progress and toggle sound effects. |

All six screens use local demo data. Use **Reset demo credentials** to restore the sample login. Orders and messages stay in your browser. The Tabs component uses `keepMounted` to preserve carts and drafts while you switch screens. Leaving Examples or reloading resets them.

## Themes

![The Doodlepop palette. Lemon, pink, mint, sky, lilac, peach, paper and ink.](docs/images/palette.png)

Open **Colors** or `dist/site/colors.html` and click a swatch to copy its CSS variable. The gallery, colors and examples work offline with JavaScript enabled.

The gallery follows your system theme while the page is open. Use the moon or sun button to preview the other theme until the next system change or page reload. Switching themes keeps your filters and demo state intact.

<details>
<summary>See the gallery in dark and light mode</summary>
<p>
  <img src="docs/images/theme-desktop.png" width="74%" alt="Desktop gallery in dark mode with a sun button">
  <img src="docs/images/theme-mobile.png" width="22%" alt="Mobile gallery in light mode with a moon button">
</p>
</details>

In your app, set `color-scheme: light dark` on `html` to follow the system. Setting it there also reaches dialogs, menus and other overlays, which mount under the document body. Use `light` or `dark` to fix the page or a single section to one scheme.

```css
html { color-scheme: light dark; }
```

In the dark scheme, fields, menus, dialogs and `paper` cards turn from paper to slate, with light outlines and black shadows. Buttons, badges and cards in the six colors keep their paint and their dark text, and a painted card also keeps the fields inside it light. Browsers without `light-dark()` support show the light surfaces.

After importing the stylesheet, override variables on `:root` for the whole app or on a container for one section.

```css
.sticker-shop {
  --dp-lemon: #ffe471;
  --dp-radius: 20px;
  --dp-shadow: 6px;
}
```

| Customize | Variables |
| --- | --- |
| Palette | --dp-lemon, --dp-pink, --dp-mint, --dp-sky, --dp-lilac, --dp-peach |
| Neutral surfaces | --dp-paper in the light scheme, --dp-slate in the dark one |
| Text and outlines | --dp-ink on paint and paper, --dp-chalk on slate, --dp-on-paper for every neutral surface, --dp-muted for placeholders |
| Type | --dp-font, --dp-display, --dp-stat-size |
| Outlines, shadows and corners | --dp-line, --dp-divider, --dp-shadow, --dp-shadow-color, --dp-radius |
| Messages and focus | --dp-danger, --dp-invalid, --dp-focus |
| Overlays | --dp-veil, --dp-overlay-z, --dp-float-z |
| Fixed Fab | --dp-fab-bottom, --dp-fab-side |

Set `--dp-on-paper` to give neutral surfaces another text and outline color than painted parts, in both schemes at once. To match your own elements, read `--dp-surface`, `--dp-outline`, `--dp-border` and `--dp-lift` from `:root`. They follow the scheme, so change the variables above instead of these.

DynaPuff, the display font, has digits of different widths. Use `--dp-font` for amounts that line up in a column, as Table does.

Include units such as px or rem for lengths. Portals mount under the document body by default. Pass a themed container ref to `portalContainer` to keep an overlay within a local theme. Motion respects `prefers-reduced-motion`.

## DOM attributes and refs

Every component accepts `className`, `style`, `id`, `ref` and native attributes for its target. The table lists the exceptions to the usual outer-element convention and the additional elements you can customize.

| Component | Default target | Additional controls |
| --- | --- | --- |
| TextField, TextArea, DateField, PasswordField, SearchField | Wrapper for className, input for style, ref and id | rootProps, inputProps |
| Switch, Checkbox | Interactive control, with id on the form input | rootProps for the label, inputRef for the form input |
| NumberField | Root, with id on the input | inputProps.ref for the editable field, inputRef for the form input |
| Select | Trigger | rootProps for the label and error, triggerProps, popupProps, portalContainer |
| Dialog, Drawer | Popup | popupProps, backdropProps, portalContainer, initialFocus, finalFocus |
| Tooltip, DropdownMenu | Popup | popupProps, portalContainer |
| ToastProvider | Viewport | portalContainer, side, align |
| Table | table | rootProps for the frame |
| Stepper | Group | valueProps |
| ListRow | The link, button or div it renders | leading, trailing |
| Tabs | Root | listProps, tabProps, panelProps |
| Accordion | Root | triggerProps, panelProps |
| Slider, Progress | Root | indicatorProps, formatValue, hideValue. Slider also supports thumbProps. |
| StatCard | Card | valueProps, --dp-stat-size |
| SideMenu, BottomNav | nav | labelVisibility, itemClassName, renderLink. SideMenu also supports portalContainer. |

When props reach the same element, class names combine and styles merge shallowly. Element-specific handlers run first. Element-specific values take precedence for ordinary attributes. Keep state and open flags on the top-level component.

```tsx
import { Card, Switch, TextField } from '@doodlepop-ui/react'

export function Settings() {
  return <Card tone="ink" style={{ '--dp-radius': '16px', '--dp-line': '2px',
    '--dp-shadow': '3px', display: 'grid', gap: 16 }}>
    <TextField label="Email" type="email"
      rootProps={{ style: { maxWidth: 420 } }}
      inputProps={{ autoComplete: 'email', 'aria-describedby': 'hint' }} />
    <small id="hint">Used for weekly updates.</small>
    <Switch label="Weekly digest" tone="pink" size="sm" defaultChecked />
  </Card>
}
```

### State and migration

- For controlled state, pair `value`, `checked`, `pressed` or `open` with its corresponding change callback. For an initial value, use `defaultValue`, `defaultChecked`, `defaultPressed` or `defaultOpen`.
- **Tabs** accepts `string | null` for value, defaultValue and the argument to onValueChange. Handle null when every tab is disabled or the list is empty. Uncontrolled tabs can return to the first enabled tab when items reappear. An explicit null keeps the selection empty.
- **Uncontrolled navigation** follows the first enabled item if the current item disappears. For links, use your router to supply the current value. **Pagination** clamps an uncontrolled page when the count drops and keeps that page when the count grows again.
- **shadcn** helpers now use a `doodlepop-` prefix. Review local edits before updating the copied components and their stylesheet together.

### Labels and errors

Text fields always show their label. Select and NumberField keep it for assistive technology only until you pass `hideLabel={false}`. Every field accepts `error`. Pass an empty string while there is nothing to report, so Select keeps its place in the page when a message appears.

```tsx
import { FieldRow, Select } from '@doodlepop-ui/react'
import { ShoppingBag } from 'lucide-react'

export function ShopField({ error = '' }: { error?: string }) {
  return <FieldRow icon={<ShoppingBag />} tone="pink">
    <Select label="Shop" hideLabel={false} error={error} items={[
      { value: 'bakery', label: 'Bakery', tone: 'peach' },
      { value: 'market', label: 'Market', tone: 'mint' },
    ]} />
  </FieldRow>
}
```

### Painted dialogs

`tone` paints the heading of a Dialog or Drawer and tints the surface below it. A Band as the first child continues the heading and ends in the same wave.

```tsx
import { Band, Button, Drawer, TextField } from '@doodlepop-ui/react'

export function Expense() {
  return <Drawer title="Groceries" tone="mint" trigger={<Button>Open</Button>}>
    <Band>Total $48</Band>
    <TextField label="Note" />
  </Drawer>
}
```

A Band reaches the edges of the popup it sits in. Set `--dp-bleed: 0px` on a padded box inside the popup to keep a Band within that box.

### Toasts

Wrap the app in one ToastProvider and call `useToast` from any component inside it. `add` returns an id. Pass that id to `update` or `close`, or reuse it with `add` to refresh the same toast.

```tsx
import { Button, ToastProvider, useToast } from '@doodlepop-ui/react'

function DeleteButton({ onDelete, onUndo }: { onDelete: () => void; onUndo: () => void }) {
  const toast = useToast()
  return <Button tone="pink" onClick={() => {
    onDelete()
    toast.add({ title: 'Sketch deleted', tone: 'pink', action: { label: 'Undo', onClick: onUndo } })
  }}>Delete</Button>
}

export function App() {
  return (
    <ToastProvider side="bottom" align="center">
      <DeleteButton onDelete={() => console.log('Deleted')} onUndo={() => console.log('Restored')} />
    </ToastProvider>
  )
}
```

Toasts close after five seconds and pause while someone hovers over or focuses the stack. Set `timeout: 0` to keep one open and `priority: 'high'` for urgent messages. Press <kbd>F6</kbd> to move focus to the stack and back.

### List rows

ListRow renders a link when it has `href`, a button when it has `onClick` and a plain row otherwise. Use it as a Dialog or Drawer trigger, or place controls in `trailing` when the row itself is not clickable. Rows next to each other get a divider, including rows inside `li` elements.

```tsx
import { Card, ListRow, Switch } from '@doodlepop-ui/react'

export function Notifications() {
  return <Card style={{ padding: 0, overflow: 'hidden' }}>
    <ListRow title="Weekly digest" description="Every Monday" trailing={<Switch label="Weekly digest" hideLabel />} />
    <ListRow title="Delivery history" href="/history" chevron />
  </Card>
}
```

### Responsive navigation

SideMenu and BottomNav can share items and state. Pass `href` to render a link. Your app chooses the breakpoint and position. See [the dashboard](playground/dashboard.tsx) and [its styles](playground/examples.css).

```tsx
import { useState } from 'react'
import { BottomNav, SideMenu } from '@doodlepop-ui/react'

export function Store() {
  const [value, onValueChange] = useState('home')
  const items = [
    { value: 'home', label: 'Home' },
    { value: 'orders', label: 'Orders', badge: 3 },
    { value: 'stock', label: 'Products' },
  ]
  const nav = { label: 'Store', items, value, onValueChange }
  return (
    <>
      <SideMenu className="store-sidebar" {...nav} />
      <h2>{items.find(item => item.value === value)?.label}</h2>
      <BottomNav className="store-dock" {...nav} />
    </>
  )
}
```

```css
.store-dock { display: none; }
@media (max-width: 880px) {
  .store-sidebar { display: none; }
  .store-dock { display: flex; position: sticky; bottom: env(safe-area-inset-bottom, 0px); }
}
```

For a sidebar that folds into a rail of icons, give every item an icon and set `labelVisibility="fit"`. The menu hides its labels while it is narrow and shows each one as a tooltip, so a width in your stylesheet is all it takes. A fixed Fab can move above the dock with `--dp-fab-bottom`, and `extended="md"` shows its label from 768 pixels up.

```css
.store-sidebar { width: 220px; }
@media (max-width: 1100px) { .store-sidebar { width: 72px; } }
@media (max-width: 880px) { :root { --dp-fab-bottom: 96px; } }
```

## Copy source with shadcn

In an app configured for shadcn, preview the files and add the Button.

```sh
pnpm dlx shadcn@4 add https://yu5ag.github.io/doodlepop-ui/r/button.json --dry-run
pnpm dlx shadcn@4 add https://yu5ag.github.io/doodlepop-ui/r/button.json
```

Import Button from the app's UI directory and load `styles/doodlepop-ui.css` once. To add components by name, merge this entry into the `registries` object in `components.json`.

```json
{ "@doodlepop-ui": "https://yu5ag.github.io/doodlepop-ui/r/{name}.json" }
```

Try `pnpm dlx shadcn@4 add @doodlepop-ui/slider`. Set `SITE_ORIGIN` at build time to point the registry and MCP links to a different base URL.

## Look up components with MCP

Add the read-only server to your MCP client configuration.

```json
{
  "mcpServers": {
    "doodlepop-ui": {
      "command": "npx",
      "args": ["-y", "@doodlepop-ui/mcp"]
    }
  }
}
```

For a local build, run `node` with the absolute path to `packages/mcp/server.mjs`.

- `list_components` returns public names and descriptions.
- `get_component` accepts `{"name":"RadioGroup"}` or `{"name":"radio-group"}`. It looks up types, props, defaults, target elements, imports, examples and the registry URL in the bundled catalog.

## Contributing

[![Pull requests welcome! Read the Doodlepop contribution guide.](docs/images/welcome.png)](CONTRIBUTING.md)

Found a keyboard bug? Have an idea for a new component? [Report a bug](.github/ISSUE_TEMPLATE/bug_report.md) or [suggest a feature](.github/ISSUE_TEMPLATE/feature_request.md). Small fixes and first pull requests are welcome.

Read the [contributing guide](CONTRIBUTING.md) for setup, checks and review guidelines. The [PR template](.github/PULL_REQUEST_TEMPLATE.md) helps you share what changed and how to try it.

[Release guide](docs/releases.md) · [Changelog](CHANGELOG.md) · [Back to the playground instructions](#get-started)

<details>
<summary><strong>Prepare a release</strong></summary>

Open feature and fix PRs against `rc`. GitHub Actions keeps one **chore: version packages** PR up to date. Merge it to release React and MCP together. After CI passes, Actions promotes `rc` to `main`, publishes both npm packages and attaches the packages and site archive to a GitHub release. See the [release guide](docs/releases.md) for initial setup and retries.

To preview the files locally, set `SITE_ORIGIN` to the public HTTPS site URL and `REPOSITORY_URL` to the HTTPS Git repository URL. The site URL can include a subdirectory. Omit credentials, query strings and fragments. With both variables exported, run `pnpm release:pack`.

The command prints a new `dist/release-*/` directory. Inspect the `site/` directory and both tarballs. Local packaging checks URLs, local references, versions and license metadata without publishing.

For local builds, unset both variables and run `pnpm pack:all` again. This restores the local registry links and writes the development tarballs to `dist/packages/`.

</details>

## License

Doodlepop UI is available under the [MIT license](LICENSE). The stylesheet includes Latin subsets of Nunito and DynaPuff. The reference site also includes Caveat. Font notices from Fontsource accompany the bundled fonts. Other scripts use the system font fallback.
