---
name: ledger-ui
description: Work on Ledger UI 2.0 — a shadcn-structured React + TypeScript design system with real Lucide icons, forty-odd primitive components and fully custom controls, plus the DOM engine that drives behaviour. Use when adding components or pages, fixing layout, popover, clipping or blur bugs, retheming, wiring interactions, writing site copy, or reviewing a change for AI-slop regressions.
---

# Ledger UI

Vite 5 + React 18.3 + TypeScript 5.6, with `lucide-react` as the one runtime dependency. The markup is JSX, the styling is one stylesheet, and the behaviour is a DOM engine that starts once inside `useEffect`. Read this before editing: every rule below exists because it broke before.

## The six principles

The system makes six claims about itself. They are rendered on the home page under `#principles`, and everything further down this file is a consequence of one of them. A change that breaks one is wrong even if it renders.

- **Tokens.** Colour, radius, shadow, type and space are variables; components read them by name, so a reskin edits one block and no component. Forbids a hex outside `:root` and `[data-theme="dark"]`, or a colour that exists in one component only.
- **Attributes.** State lives in `data-state`, `data-variant`, `aria-checked`, `aria-selected`, `aria-pressed`. Forbids `.is-open` classes, inline styles that encode state, and React state that duplicates the DOM.
- **Portals.** Menus, dialogs, sheets and date pickers mount into `#layer-root` and take positions from measured rects. Forbids `position: absolute` dropdowns and panels clamped to a viewport edge.
- **Hand-drawn controls.** Checkbox, radio, switch, slider, calendar, select and scrollbar are all drawn here. Forbids a native `select`, `input[type=range]`, `input[type=date]`, `progress`, or OS scrollbar reaching the page.
- **Press without drift.** A press shrinks the painted frame 1.5% and lays a 9% wash over it; the glyph and the label keep their size and centre. Forbids any transform, `top` or `margin` correction on an icon or a label, and any width change on `:active`.
- **Agent notes.** This file ships with the build and is rendered as a document in the gallery's Agents section. Forbids landing a change and leaving this document describing the old behaviour.

## File map

| Path | What lives there |
| --- | --- |
| `app/src/styles/ledger.css` | Tokens, reset, components, responsive rules, late layout and blur fixes — one stylesheet, never reformatted |
| `app/index.html` | The sprite (`<svg class="sprite">`, ids `#i-<name>`), the theme boot script, `#layer-root`, `.toast-region`, the `<template id="tpl-*">` bodies and the `#skill-md` data island this file is copied into |
| `app/src/App.tsx` | The shell: sidebar, topbar, scrolling content column, footer; mounts the engine once, owns the hash route, caches the gallery |
| `app/src/lib/router.tsx` | `useRoute()`, `navigate()`, and the `ledger:navigate` / `ledger:go` events the engine fires |
| `app/src/lib/site.ts` | The site map: `LIBRARY`, `GALLERY` (fifteen sections with counts), `DOCS` (six pages), `PAGE_TOC`, `ICON_TOTAL` |
| `app/src/components/*.tsx` | Shell chrome: `Sidebar` (with the page's contents list), `Topbar`, `PageHead`, `Footer`, `CodeBlock` |
| `app/src/components/ui/*` | Forty-odd shadcn-style primitives plus a barrel: Button, Badge, Avatar, Kbd, Field, Switch, Chip, Card, Icon, Alert, Accordion, Tabs-like disclosure, Menubar, ContextMenu, NavigationMenu, Pagination, Drawer, AlertDialog, Carousel, BarChart, Resizable, ScrollArea and friends |
| `app/src/pages/*` | `Home`, `ComponentsGallery`, `IconsPage` (all 2,181 glyphs), `NotFound` |
| `app/src/pages/docs/*` | The six documentation pages sharing `DocLayout`, `DocSection` and `Note` |
| `app/src/sections/*.tsx` | One file per gallery section (Buttons … Agents), pure markup composed from primitives |
| `app/src/lib/ledger.ts` | The whole DOM engine — icons, theme, layers, menus, selects, sliders, calendar, table, toasts — inside `initLedger()` |
| `app/src/lib/icons.ts`, `highlight.ts`, `cn.ts` | Sprite names, the code highlighter, the class merge |
| `#skill-preview` | This file rendered by a ~90 line markdown reader: headings, lists, tables, fences, bold, links, inline code |

### How the app is wired

- **React owns the markup, the engine owns the behaviour.** `App.tsx` renders the tree and `useEffect(() => { initLedger(); }, [])` starts the engine after the DOM exists. `initLedger()` carries a `started` guard, so React StrictMode's double effect is harmless.
- **Do not build a second interaction layer in React.** Menus, selects, dialogs, the calendar, the table and the hold-to-confirm button are driven by the engine with delegated listeners and `data-*` attributes. Adding a React listener for the same trigger produces two panels.
- **Everything the engine clones or queries by id stays in `index.html`.** The sprite, `#layer-root`, `.toast-region`, the `<template>` elements and the `#skill-md` island must not move into JSX — React would render template children into `.content`.
- **`ledger.ts` is deliberately untyped.** It is a 120k-character engine behind `// @ts-nocheck`; annotating it would mean rewriting working logic. New React code is fully typechecked — `npx tsc --noEmit` must stay clean.
- **The CSS is one file.** No CSS modules, no Tailwind, no styled-components. A selector in `ledger.css` must keep working on the markup React renders, so class names and `data-*` attributes are part of the public contract.
- **Routing is a hash reader, not a library.** `useRoute()` parses `#/path#anchor`, `App.tsx` re-runs `remountLedger()` on every path change, and the gallery is hidden rather than unmounted so its wiring survives a round trip.

## Markup contract

- **Icons have two spellings and one source.** React components write `<Icon name="search" />`; hand-written markup writes `<i class="ico" data-i="search"></i>` and is hydrated into an inline `<svg class="icon">`. Both resolve to real `lucide-react` glyphs. Never paste raw SVG, never draw a glyph with a character.
- Buttons: `<button class="btn" data-variant="primary|secondary|outline|ghost|danger|danger-soft|link">`, sizes `btn--sm`, `btn--lg`, `btn--icon`. A destructive action that needs a guard is `btn--hold` (`data-hold="900"`): hold to commit, release, Escape or blur cancels, and the fill is both the progress and the cancel affordance.
- Floating layers: `data-menu`, `data-popover`, `data-select`, `data-combobox`, `data-datepicker`, `data-dialog-open`. Never `position: absolute` a dropdown.
- State is `data-state` / `aria-selected` / `aria-checked` / `aria-pressed`, never an ad-hoc `.is-open` class.
- Spacing comes from `--space-*`; gutters come from grid `gap`, never from child margins.

## Non-negotiables

1. **No native controls in the UI layer.** No `<select>`, `<input type=range>`, `<input type=date>`, `<progress>`, default scrollbars. Text inputs keep a borderless native box inside a styled wrapper; everything else is rebuilt.
2. **Real icons, centred by the box.** Lucide only, 1.75 stroke. A keycap is a symbol, never a character: `⌘`, `⇧`, `↵` and `← → ↑ ↓` are sprite icons (`#i-command`, `#i-shift`, `#i-corner-down-left`, `#i-arrow-*`); only letterforms stay text. Every `.icon` sits in a slot that centres it, so the glyph box and the control box share one centre. A `translate`, `top` or `margin` correction on an icon — or on initials — is a bug: fix the slot, not the glyph. Keycap letters obey the same rule one level down, with `text-box: trim-both cap alphabetic` so a letter centres on its cap band.
3. **Two palettes, one structure.** Every colour is a token. A hard-coded hex outside `:root` and `[data-theme="dark"]` is a bug.
4. **Motion receipts, not fireworks.** 90–140ms hover, 140–190ms layers, 260ms dialogs and toasts. Max 10px travel, max scale 0.985. Respect `prefers-reduced-motion`.
5. **Restraint.** No gradients on surfaces, no purple-on-white hero, no three-colour shadows, no emoji bullets, no uppercase-everywhere labels. Glass is allowed only through the recipe below, never as a stack of effects.
6. **Nothing moves that the user did not move.** Icons keep their box, dialogs keep the page still, rows keep their width. Any pixel that shifts on click is a regression — `.btn--icon:active` explicitly opts out of the press scale.
7. **Containment beats squeezing.** A keycap, an affix, a badge or an icon never shrinks to fit and never pokes through a border. Hide the decorative part — the keycap, the word "Search" — before anything overflows.
8. **Every value has a keyboard.** If a control displays a number, a date or a range, that text is an input. Clicking it and typing must work, with the same clamp and snap the pointer gets.
9. **A panel is never wider than what opens it.** A menu, a select listbox or the account chip's menu is exactly the width of its trigger and opens on the side its trigger sits. `matchWidth` in `openAnchored()` is the mechanism; a fixed pixel width is the bug. The user has said this twice.
10. **Additions only.** Do not delete a section, tile, stat, badge, link or row because a redesign suggests it. If the request did not name it, it stays. Rewrite copy in place instead of removing the thing that carries it.
11. **Claims match the build.** "No dependencies" is false: `lucide-react` is one. Numbers in copy come from code — `ICON_TOTAL`, `GALLERY`, `DOCS` — not from memory.

## Frosted surfaces

Dialogs, sheets, drawers, the command palette, toasts and menus are translucent and blurred on purpose. The fill is thin enough that the page reads through it as colour, never as legible text. These are the only sanctioned values:

| Surface | Fill | Blur |
| --- | --- | --- |
| `.dialog`, `.sheet`, `.command`, `.ui-drawer` | 10% shade gradient over `color-mix(var(--surface) 56%, transparent)` | `blur(28px) saturate(170%)` |
| `.menu-panel` and the other layer panels | 10% shade over 55% | `blur(20px) saturate(180%)` |
| `.toast` | 10% shade over 56% | `blur(28px) saturate(180%)` |
| `.scrim`, `.ui-overlay` | `color-mix(#0b0b0a 28%, transparent)`, no filter | none |
| Dark theme | 6% white over 62% for dialogs, 60% for toasts | same |

Four ways this breaks, all of them shipped at least once:

- **An opacity animation on the surface kills its own blur.** A completed or filled animation keeps the element in its own paint group, and a `backdrop-filter` inside that group samples nothing: the panel renders translucent but perfectly sharp. Every entry keyframe — `dialog-in`, `sheet-in`, `toast-in`, `pop-in`, `sheet-up`, `sheet-in-right` — is transform only, and every fill is `backwards`, never `both`.
- **An opacity animation on the ancestor kills the child's blur.** The scrim used to fade `opacity`; a dialog inside it rasterised its backdrop before the filter existed and never re-sampled, so the page stayed legible through the panel. The scrim now fades its tint (`scrim-in` animates `background-color`), and the bottom-sheet overlay does the same.
- **A white highlight layer re-opaques the panel.** `linear-gradient(#ffffff 8%, transparent)` on top of the fill is what made glass look like plastic. There is no white layer on dialogs, menus or toasts; depth comes from the shade and the shadow.
- **A filter on the scrim is not a blur.** Darkening the page does not blur what shows through the dialog, and a filtered ancestor strips the dialog's own sample. The scrim is tint and nothing else.

Verify with a screenshot on a **fresh load**, before touching any style: any later mutation on the panel re-rasters it and hides the bug. Read `getComputedStyle(el).backdropFilter` only as a second opinion — it returns the right string even when the paint is wrong.

## Interaction contract

- **One surface per trigger.** Opening the same trigger twice toggles; a different trigger closes the previous layer first. No stacked popups.
- **A click dismisses, a press does not.** Outside dismissal is a `click` in the capture phase on `document`, never `pointerdown`, so a press that becomes a drag cannot take the panel out from under the pointer. A press on the trigger is exempt — the trigger keeps its own toggle. A sheet answers its scrim exactly like a dialog, and Escape still closes whatever is on top.
- **A menu is never narrower than its trigger.** `openMenu` copies the trigger's rendered width into `min-width` — it only ever grows — so the panel lines up with the chip or button it hangs from. The account menu is 227px because the chip is 227px, and it opens upward because the chip sits at the bottom of the sidebar.
- **A dialog takes its children down.** `closeLayer()` closes every layer above a modal, so no orphan select survives the dialog.
- **Anchored layers follow the scroll.** `followAnchors()` re-places every open layer on scroll and resize, and dismisses the layer once its trigger leaves the viewport. Never clamp a panel to the viewport edge — it stops tracking.
- **An exit is removed when it ends, never before.** Every close timer equals its animation: `dialog-out` 190ms and removal at 190ms, sheet 280ms and removal at 276ms, drawer 260ms and unmount at 280ms, toast 140ms and removal at 170ms. A panel that freezes a few pixels into its close means the timeout is shorter than the animation — that is the whole bug class.
- **Toasts are identified.** `toast({ id })` morphs the live toast with that id (height plus cross-fade) instead of appending a twin. An action toast stays until used or dismissed, and taking the action morphs that same card. Plain toasts expire in 4.2s. Max three on screen. The keyboard spelling of undo is Ctrl/⌘+Z, wired to the standing toast action.
- **Focus has one voice.** Bordered controls (`.input`, `.select-trigger`, `.search-trigger`) answer focus with a border tint plus a 3px 11% halo. Borderless controls answer with a single detached 2px ring at 42%. Never both. Validation outranks the accent: an invalid field keeps its `--danger` border and a hazard-coloured halo through hover and focus — a red field with a blue ring is a bug.
- **A press never moves what is inside.** `:active` on a button that holds an icon keeps `transform: none` and presses with a tint laid over its own surface — `.btn::after` fades in a `color-mix(in srgb, var(--foreground) 9%, transparent)` wash — instead of shrinking the box. Only a text-only `.btn` keeps the 0.985 shrink, and `.btn--hold` presses through its own fill.
- **Tooltips are momentary.** One tooltip exists at a time: 460ms delay, `pointerout`, a press, a scroll, Escape/Tab, focus loss or any other surface closes it. `focusin` opens it only when the target matches `:focus-visible`. Any `.btn--icon` that carries an `aria-label` but no hint is given the label as its hint when it mounts. The pending timer belongs to the host under the pointer, so sliding from one button to the next can never cancel the second hint.
- **Numbers are typed, not only stepped.** Steppers hold a real input (digits only, clamped, `↑`/`↓` step). Sliders carry one input per thumb; a typed value clamps to the range, snaps to the step and repaints the track.
- **Only the digit that changed moves, and it never stops mid-run.** `rollNumber(host, dir, prev)` draws the value as one vertical reel per digit over the real input, and a reel still in flight is caught where it is and retargeted. Travel is 1–5 slots, 95–260ms, motion blur ≤1.15px that clears as the reel lands. Typing never animates.
- **The sidebar highlight is one pill.** `.side-active` rides the active row with `translateY` and `height` from its rect, so it glides 260ms instead of blinking. The active section is chosen by geometry — the last section whose top has passed the 96px band — not by callback order. A click places the pill at its destination immediately and the pill is locked until the smooth scroll stops.
- **The page's contents list lives in the sidebar only.** `PAGE_TOC` in `site.ts` is the single source; the sidebar renders it as `data-spy` links and the engine marks the active one. A second table of contents inside the document is a duplicate, not a feature.
- **Dates are typed as often as clicked.** `parseDateString()` reads `2026-03-12`, `12/03/2026`, `12 Mar 2026`, `today`, `tomorrow`, a weekday or a bare day. Typing a valid date flips the month, marks the day, and Enter commits it. A range's band previews while its second point is unpicked, and either endpoint is a drag handle.
- **Rows arrive, they do not fade.** Sorting is a FLIP glide (260ms transform). No per-row animation, no stagger, no replay.
- **The document owns its scrollbars.** Page, panels, code blocks and the table share one thin thumb over a transparent track. A native bar anywhere is a native control.
- **Row actions are hover-revealed.** `.cell-actions .btn` sits at 0 opacity, returns on row hover, `:focus-within`, and while its menu is open; `@media (hover: none)` pins it visible.

## Regression registry

Every row shipped broken in an earlier version of this file. Each one has a check.

| # | Failure | Cause | Fix / check |
| --- | --- | --- | --- |
| 1 | Row menu clipped by the table | `absolute` inside `overflow:auto` | Portal to `#layer-root`, fixed coords from `getBoundingClientRect()` |
| 2 | Select stretches the dialog | Listbox rendered inside the modal flex column | Listbox is a sibling of the dialog in `#layer-root` |
| 3 | Sort arrow ambiguous | Two arrows animated independently | One glyph, active direction at 100%, inactive 18%; third click clears |
| 4 | Empty search state escapes the panel | Empty node was a sibling of the panel | Empty state is a panel child, hidden with the list |
| 5 | Range slider fill wrong | Fill anchored at 0% | Fill runs thumb-to-thumb; thumbs clamp by one step |
| 6 | Icons drifted off centre | Nudges added one component at a time | One contract: the slot centres the box — `translate: 0` on every `.icon` |
| 7 | Preview tiles touch | Margins on children | Tiles are grid items; gutter is `gap: 16px` |
| 8 | Whole layout pushed aside | Sidebar placed in the grid | Sidebar is a flex sibling; fixed only under 1080px |
| 9 | Slider did nothing | No pointer capture | `setPointerCapture`, pointermove on the thumb, snap to step |
| 10 | Calendar half-built | Month view only | Month/year picker, outside days, today dot, arrows/Home/End, range band |
| 11 | Table lost its sort state | Class-based state cleared on re-render | State lives in `tableState`; headers derive from it |
| 12 | Focus lost after closing a layer | No opener stored | The layer keeps `opener` and restores focus on close |
| 13 | Two popups on one trigger | Open path did not check the stack | `openAnchored` closes an existing layer with the same opener |
| 14 | Popups outlived the dialog | `closeLayer` removed one node | A modal closes the layers stacked above it |
| 15 | Every field showed a double outline | Global `:focus-visible` ring plus a 1px border | One rule per control class |
| 16 | Panel pinned to the viewport edge while scrolling | `place()` clamped `top` | No vertical clamp; `followAnchors()` dismisses instead |
| 17 | Toasts piled up on repeat actions | Every call appended a node | `toast({ id })` updates in place, height and opacity morphed |
| 18 | Icons jumped when a dialog opened | `overflow: hidden` removed the classic scrollbar | `html { scrollbar-gutter: stable }` |
| 19 | Avatars rendered as wide ovals | `.menu-item > span` set `flex: 1 1 auto` on every span | Avatar spans are pinned `flex: none` |
| 20 | Switches only responded to clicks | No pointer path | Pointer capture drag inside a 7px threshold, spring snap after |
| 21 | Tooltip stayed after the click, and stacked | `focusin` opened one on every mouse press | One `closeTooltip()` owns every dismissal path |
| 22 | `⌘K` poked through the search pill | Shrinkable trigger and keycap | `flex: none` on the trigger, `min-width: 0` on `.kbd`, trigger folds to its icon under 1060px |
| 23 | Affixes read smaller than the typed text | `.input-affix` was an 11.5px caption | Affix inherits the input size |
| 24 | Seat count could not be typed | The stepper input shipped `readonly` | A real input, clamped, `↑`/`↓` step it |
| 25 | Slider value could not be typed | The value was a `<span>` readout | A real input per thumb, clamped and snapped |
| 26 | Native scrollbars inside a custom system | Only `.scroll` was styled | One thumb everywhere: `scrollbar-width/color` plus `::-webkit-scrollbar` |
| 27 | Header select-all lost its dash | The box only carried the check glyph | `hydrateIcons()` appends `minus`; the indeterminate rules swap it in |
| 28 | Sorting replayed a per-row fade | `animation: row-in` on every `tr` | Animation removed; FLIP transform, 260ms |
| 29 | Keys typed as characters | `⌘ ↵ ⇧ ← →` were text glyphs | Every key in a keycap is a sprite symbol |
| 30 | An error turned blue when focused | `.input:focus-within` outranked `[data-invalid="true"]` | The hazard token owns every state |
| 31 | Numbers teleported | Readouts rewritten in place | `rollNumber()`: one reel per digit, retargeted mid-flight |
| 32 | The sidebar highlight blinked | The active row was painted per link | One `.side-active` pill, geometry picks the row |
| 33 | Dialog and toast were transparent but sharp | The scrim faded `opacity`, so the panel's `backdrop-filter` rasterised against an unfinished backdrop | The scrim fades its tint (`scrim-in`); entry keyframes are transform only |
| 34 | Glass looked like plastic | White highlight gradients sat over the fill | Highlight layers deleted; shade comes from a 10% black gradient |
| 35 | The dialog's close froze near the end | Entry animation reversed for 120ms, the node was removed after 110ms | Dedicated `dialog-out` 190ms, removal timer also 190ms |
| 36 | Account menu opened wider than its chip | A fixed 318px width was tried to stop the email wrapping | Panel is trigger-width (227px); long lines truncate inside it, the geometry never moves |
| 37 | The page contents appeared twice | A second table of contents inside the document body | One list, in the sidebar, from `PAGE_TOC` |
| 38 | The docs claimed zero dependencies | Copy written before `lucide-react` landed | Stat row and prose say one dependency, and name it |
| 39 | The icons page showed ninety glyphs | It rendered the inlined sprite list | The page imports all 2,181 `lucide-react` exports, arrives lazily on its route |

## Adding a component

1. Put markup in the matching `app/src/sections/*.tsx` file, under a `<section id>` inside a `.tiles` grid, in a `.tile` with a `.tile-title`. Use `className`, `htmlFor`, `defaultValue`/`defaultChecked` — the engine reads and writes the DOM, so inputs stay uncontrolled.
2. If the markup repeats, add a primitive in `app/src/components/ui/` and export it from the barrel; the section composes the primitive instead of hand-rolling a second one.
3. Style it in the component block of `ledger.css`, not inline. Reuse tokens; if a value repeats three times, promote it to a custom property. A new section also gets an entry in `GALLERY` and in `PAGE_TOC`.
4. Wire behaviour in `initLedger()` with an `init*` function that is idempotent (`if (node.dataset.wired) return`). An element that must be wired on every page load is matched by a `data-*` hook, never by a React ref.
5. Route any floating surface through `openAnchored()` or `openModal()` so dismissal, Escape, focus trap, stacking and repositioning are inherited.
6. Give every glyph a fixed box. If a control's label or icon can change, reserve the width first.
7. Add a row to the registry only when you fix a class of bug, not a one-off tweak — and add the principle it violated if it is not there yet.

## Verify before you hand it back

```bash
cd app
npm install          # once
npx tsc --noEmit     # types: the React tree must be clean, the engine is @ts-nocheck
npm run build        # tsc --noEmit && vite build
npm run dev          # http://127.0.0.1:5173
```

```js
// paste in the console of the open page
const errs = [];
window.addEventListener('error', e => errs.push(e.message));
document.querySelectorAll('[data-i]').length;                    // 0 — every icon hydrated
document.querySelectorAll('select,input[type=range],input[type=date],progress').length; // 0 — no native controls
document.querySelectorAll('.cal-cell').length;                  // 42 per calendar
[...document.querySelectorAll('use')].filter(u => !document.getElementById(u.getAttribute('href').slice(1))).length; // 0 — no dangling symbol
errs;                                                            // [] — nothing threw during init
```

Then by hand:

- Open the invite dialog on a fresh load: the page behind it is colour, not text. Same for a toast, and for the account menu over a card.
- Close the invite dialog and watch it: it eases the whole way out, then the scrim finishes with it. No freeze, no snap.
- Click the same trigger three times: exactly one panel, then none, then one.
- Open the invite dialog, open its role select, then press Escape: both disappear.
- Scroll with a select open: the panel tracks the trigger and dismisses once the trigger leaves the viewport.
- Click the undo toast twice: one toast, morphed. Press Ctrl/⌘+Z: the standing action fires.
- Slide the pointer from the gear to the bell without leaving the topbar: exactly one tooltip, and it reads the button you stopped on.
- Open the range field and drag an endpoint two weeks out: the band follows the pointer, one commit on release.
- Type `12 mar 2026` into the date field and press Enter: March is on screen, the 12th is committed.
- Type `9` into the seats stepper, then press `→`: the value is 10 and the slider agrees.
- Drag a switch knob left and right: it flips past the threshold and snaps without a second toggle.
- Open the account menu: exactly as wide as the chip, opening upward, never pushed off the sidebar's edge.
- Walk the sidebar on `/components` and `/docs/foundations`: one contents list, the active row tracking the scroll.

## Known limits

- Fonts load from the network on first paint; the sprite is inlined, so icons never reflow. The icons page pulls `lucide-react` in its own chunk.
- The engine runs once per page load (`initLedger()` guard); routes rewire through `remountLedger()`, and a hot-module reload of the engine needs a page reload.
- The gallery markup is static: nothing in the JSX is driven by React state. That is intentional — the DOM stays stable, which is what makes every rule here checkable.
- The calendar is Monday-first and English-only; `DOW` and `MONTHS` are the extension points.
- Table sorting is client-side over the rendered rows; wire `applySort` to a request when rows come from a server.
- `followAnchors()` listens on `window` with capture, so a page that scrolls a nested container also keeps panels placed.
- The markdown reader behind the Agents section is a reader, not a renderer: raw HTML in this document is escaped on purpose, so keep to headings, lists, tables, fences, bold, links and inline code.
- Both panels in the agents section are capped at 520px so the two tiles keep the same height; this document fills its tile instead of leaving dead space.
- `#skill-md` is a copy, not a build step: after editing this file, copy the body into `index.html` and `embedded-skill.md` or the app keeps rendering the old text.
