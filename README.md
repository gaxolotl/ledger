<p align="center">
  <img src="https://api.iconify.design/lucide/layers.svg?color=%238a8377&height=76&width=76" width="76" height="76" alt="" />
</p>

<h1 align="center">Ledger UI</h1>

<p align="center">The UI library you were looking for. Built on React and TypeScript.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@gaxolotl/ledger-ui"><img alt="npm version" src="https://badgen.net/npm/v/@gaxolotl/ledger-ui"></a>
  <a href="https://github.com/gaxolotl/ledger"><img alt="GitHub gaxolotl/ledger" src="https://badgen.net/badge/github/gaxolotl%2Fledger/blue"></a>
  <img alt="React 18.3" src="https://badgen.net/badge/react/18.3/blue">
  <img alt="TypeScript 5.6" src="https://badgen.net/badge/typescript/5.6/blue">
  <img alt="46 components" src="https://badgen.net/badge/components/46/blue">
  <img alt="2,181 icons" src="https://badgen.net/badge/icons/2%2C181/blue">
</p>

Ledger UI is a compact design system for React: 46 primitives, all 2,181 Lucide icons, and controls drawn here rather than borrowed from the browser — checkbox, radio, switch, slider, calendar, select, scrollbar.

State lives in `data-*` and `aria-*` attributes. Floating surfaces mount to a portal and take their position from the trigger they hang off. A press shrinks the painted frame and never moves the glyph inside it.

## Install

```bash
npm install @gaxolotl/ledger-ui
```

```tsx
import { Card, Field, Input, Switch } from "@gaxolotl/ledger-ui";
import "@gaxolotl/ledger-ui/styles.css";

export function Preferences() {
  return (
    <Card title="Preferences" icon="sliders-horizontal">
      <Field label="Work email" hint="One invite, no reminder emails.">
        <Input type="email" placeholder="teammate@studio.com" />
      </Field>
      <Switch label="Send a welcome email" defaultChecked />
    </Card>
  );
}
```

`react` and `react-dom` are peers, so the package never brings a second copy of either. `lucide-react` comes with it, which is what makes `<Icon name="layers" />` resolve any of the 2,181 names without a sprite or a setup call. Types are emitted next to the ESM build.

## Features

* Foundations
  * Colour, radius, shadow, type and spacing as CSS custom properties in one `:root` block
  * A dark theme on the same structure, swapped by `html[data-theme="dark"]`
  * State carried by `data-state`, `data-variant` and ARIA attributes, not by classes
* Components
  * Buttons in seven variants and four sizes, plus button groups, icon buttons, links and hold-to-confirm
  * Fields: input, textarea, select, combobox, date picker, OTP, stepper, switch, checkbox, radio, slider
  * Overlays: dialog, alert dialog, sheet, drawer, command palette and toasts, all translucent and blurred over the page
  * Menus: dropdown, context, menubar and navigation menu, anchored to their trigger’s measured rect
  * Data: sortable table with row actions, pagination, empty states, bar chart
  * Layout: cards, tiles, resizable panes, scroll areas, aspect ratio, carousel
  * Feedback: alerts, badges, chips, spinners, tooltips, hover cards
* Icons
  * Every Lucide glyph at 1.75 stroke, hydrated from a sprite so nothing reflows
  * A searchable gallery of all 2,181 of them
* Interaction
  * Floating surfaces follow their trigger on scroll and dismiss when it leaves the viewport
  * Keyboard paths for menus, dialogs, calendars, steppers and sliders
  * Motion capped at 10px travel and 0.985 scale, with `prefers-reduced-motion` respected
* Docs
  * 15 component sections and 6 documentation pages
  * A contents list for every page, in the sidebar

## Quick start

```bash
git clone https://github.com/gaxolotl/ledger.git
cd ledger/app
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # serve the built site
```

## What’s inside

| Path | What it is |
| --- | --- |
| `app/` | The Vite + React 18 + TypeScript site |
| `app/src/styles/ledger.css` | Every token, component and responsive rule, in one stylesheet |
| `app/src/lib/ledger.ts` | The DOM engine: icons, layers, menus, selects, sliders, calendar, table, toasts |
| `app/src/components/ui/` | The 46 primitives, one concern per file, re-exported from a barrel |
| `app/src/sections/` | One file per component section |
| `app/src/pages/` | Home, component gallery, icon gallery, documentation |
| `ledger-ui.html` | The same kit as one standalone HTML file, no toolchain |
| `SKILL.md`, `app/SKILL.md` | Agent-facing guides: conventions, contracts, regression registry |

## Theming

Every colour is a token, so a reskin is one block. The defaults:

```css
:root {
  --background: #ffffff;
  --surface: #ffffff;
  --foreground: #1d1d1b;
  --secondary-foreground: #6a655e;
  --border: rgba(17, 17, 17, 0.09);
  --primary: #0075de;
  --primary-soft: #eaf3fd;
  --danger: #d1483f;
  --radius: 6px;
  --font-sans: Inter, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
}

html[data-theme="dark"] {
  --background: #191919;
  --surface: #1f1f1f;
  --foreground: #ededeb;
}
```

Components read the tokens by name, so overriding them anywhere downstream — a `[data-theme]` block, a route wrapper, a media query — retints everything inside.

## Deploying

The build is static. `wrangler.jsonc` is checked in, so a Cloudflare Worker deploys the built site with one command:

```bash
npx wrangler deploy
```

It installs and builds `app/`, then uploads `app/dist` as the Worker’s assets. Connect the repository under **Workers & Pages** and the same file drives every push — set the project’s output directory to `app/dist` so the dashboard and the config agree.

On Cloudflare Pages instead: root directory `app`, build command `npm run build`, output directory `dist`, and `NODE_VERSION=20`.

Routes are hash-based (`#/components`, `#/docs/theming`), so the host serves one `index.html`; `not_found_handling` is already `single-page-application`.

## Contributing

Issues and pull requests are welcome. `npm run build` type-checks the React tree before it bundles, so a broken contract fails the build rather than the page.

Before changing markup, read `SKILL.md` for the conventions components follow and `app/SKILL.md` for the app itself: file map, markup contract, the frosted-surface recipe, interaction timings and the regression registry.