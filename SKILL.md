---
name: ledger-ui
description: Work on the Ledger UI single-file component kit (ledger-ui.html) — a warm, shadcn-structured design system with Lucide icons and fully custom controls. Use when adding components, fixing layout/popover/clipping bugs, retheming, or reviewing changes for AI-slop regressions.
---

# Ledger UI

One HTML file, no build step, no framework. `ledger-ui.html` holds the tokens, thirteen component families, the layer manager and the live documentation page. Read this before editing: every rule below exists because it broke before.

## File map

| Region | What lives there |
| --- | --- |
| `<head> > <style>` | Tokens, reset, components, responsive rules |
| `<svg class="sprite">` | Inlined Lucide symbols, ids `#i-<name>` |
| `.app` | Sidebar + topbar + one scrolling content column |
| `#layer-root` | Every popover, menu, listbox, tooltip, date picker |
| `#toast-region` | Toasts (one live region, bottom left) |
| `<template id="tpl-*">` | Dialog and sheet bodies, cloned on open |
| `<script>` IIFE | Icons, theme, layers, menus, selects, sliders, calendar, table |
| `#skill-preview` | This file rendered as a document by a ~40 line markdown reader (headings, lists, tables, fences, inline code) |

## Markup contract

- `<i class="ico" data-i="search"></i>` — hydrated into an inline `<svg class="icon">`. Never paste raw SVG; add the symbol or reuse a name.
- Buttons: `<button class="btn" data-variant="primary|secondary|outline|ghost|danger|danger-soft|link">`, sizes `btn--sm`, `btn--lg`, `btn--icon`. A destructive action that needs a guard is `btn--hold` (`data-hold="900"`): hold to commit, release/Escape/blur cancels, and the fill is both the progress and the cancel affordance. A destructive action that needs a guard is `btn--hold` (`data-hold="900"`): hold to commit, release/Escape/blur cancels, and the fill is both the progress and the cancel affordance.
- Floating layers: `data-menu`, `data-popover`, `data-select`, `data-combobox`, `data-datepicker`, `data-dialog-open`. Never `position: absolute` a dropdown.
- State is `data-state` / `aria-selected` / `aria-checked` / `aria-pressed`, never an ad-hoc `.is-open` class.
- Spacing comes from `--space-*`; gutters come from grid `gap`, never from child margins.

## Non-negotiables

1. **No native controls in the UI layer.** No `<select>`, `<input type=range>`, `<input type=date>`, `<progress>`, default scrollbars. Text inputs keep a borderless native box inside a styled wrapper; everything else is rebuilt.
2. **Real icons, centred by the box.** Lucide only, 1.75 stroke. A keycap is a symbol, never a character: `⌘`, `⇧`, `↵` and `← → ↑ ↓` are sprite icons (`#i-command`, `#i-shift`, `#i-corner-down-left`, `#i-arrow-*`); only letterforms stay text. Every `.icon` is `translate: 0` inside a flex or grid slot that centres it, so the glyph box and the control box share one centre — no per-component nudges, ever. Nothing is nudged: the slot centres the box and the box centres the glyph, so a `translate`, `top` or `margin` correction on an icon — or on initials — is a bug. Fix the slot, not the glyph. Keycap letters obey the same rule one level down: `.kbd-key` trims the text box to the cap band (`text-box: trim-both cap alphabetic`), so a letter centres on its cap instead of on a line box that reserves descender space.
3. **Two palettes, one structure.** Every colour is a token. A hard-coded hex outside `:root` and `[data-theme="dark"]` is a bug.
4. **Motion receipts, not fireworks.** 90–140ms hover, 140–190ms layers, 260ms dialogs and toasts. Max 10px travel, max scale 0.985. Respect `prefers-reduced-motion`.
5. **Restraint.** No gradients on surfaces, no glassmorphism stacks, no purple-on-white hero, no three-colour shadows, no emoji bullets, no uppercase-everywhere labels.
6. **Nothing moves that the user did not move.** Icons keep their box, dialogs keep the page still, rows keep their width. Any pixel that shifts on click is a regression — `.btn--icon:active` explicitly opts out of the press scale.
7. **Containment beats squeezing.** A keycap, an affix, a badge or an icon never shrinks to fit and never pokes through a border. Hide the decorative part (the keycap, the word "Search") before anything overflows.
8. **Every value has a keyboard.** If a control displays a number, a date or a range, that text is an input. Clicking it and typing must work, with the same clamp and snap the pointer gets.

## Interaction contract

- **One surface per trigger.** Opening the same trigger twice toggles; a different trigger closes the previous layer first. No stacked popups.
- **A click dismisses, a press does not.** Outside dismissal is a `click` in the capture phase on `document`, never `pointerdown`, so a press that becomes a drag cannot take the panel out from under the pointer. A press on the trigger is exempt — the trigger keeps its own toggle. A sheet answers its scrim exactly like a dialog, and Escape still closes whatever is on top.
- **A menu is never narrower than its trigger.** `openMenu` copies the trigger's rendered width into `min-width` — it only ever grows — so the panel lines up with the chip or button it hangs from.
- **A dialog takes its children down.** `closeLayer()` closes every layer above a modal, so no orphan select survives the dialog.
- **Anchored layers follow the scroll.** `followAnchors()` re-places every open layer on scroll and resize, and dismisses the layer once its trigger leaves the viewport. Never clamp a panel to the viewport edge — it stops tracking.
- **Toasts are identified.** `toast({ id })` morphs the live toast with that id (height + cross-fade) instead of appending a twin. An action toast (`action: {label, run}`) stays until used or dismissed, and taking the action morphs that same toast in place — it never opens a second card. Plain toasts expire in 4.2s. Max three on screen. The keyboard spelling of undo is Ctrl/⌘+Z, wired to the standing toast action.
- **Focus has one voice.** Bordered controls (`.input`, `.select-trigger`, `.search-trigger`) answer focus with a border tint plus a 3px 11% halo. Borderless controls answer with a single detached 2px ring at 42%. Never both. Validation outranks the accent: an invalid field keeps its `--danger` border and a hazard-coloured halo through hover and focus — a red field with a blue ring is a bug.
- **A press never moves what is inside.** `:active` on a button that holds an icon keeps `transform: none` and presses with a tint laid over its own surface — `.btn::after` fades in a `color-mix(in srgb, var(--foreground) 9%, transparent)` wash, which darkens a light theme and lifts a dark one — instead of shrinking the box, so no glyph can shift by a fraction of a pixel. Only a text-only `.btn` keeps the 0.985 shrink, and `.btn--hold` presses through its own fill. An icon that jumps when you click is a bug, not a flourish.
- **Tooltips are momentary.** One tooltip exists at a time: 460ms delay, `pointerout`, a press, a scroll, Escape/Tab, focus loss or any other surface closes it. `focusin` opens it only when the target matches `:focus-visible`, so a mouse press never leaves a label behind. Any `.btn--icon` that carries an `aria-label` but no hint is given the label as its hint when it mounts, so no icon-only control is silent. The pending timer belongs to the host under the pointer, and a leave that arrives after the next host was armed is ignored — sliding from one button to the next can never cancel the second hint.
- **Numbers are typed, not only stepped.** Steppers hold a real input (digits only, clamped, `↑`/`↓` step). Sliders carry one input per thumb; a typed value clamps to the range, snaps to the step and repaints the track.
- **Only the digit that changed moves, and it never stops mid-run.** `rollNumber(host, dir, prev)` draws the value as one vertical reel per digit over the real input (`41 → 42` spins the last reel, the `4` holds still), and a reel still in flight is caught where it is and retargeted — a fast drag or a held stepper keeps the motion, never restarts it, and never leaves the control's clipped window empty. Travel is 1–5 slots, 95–260ms, with a motion blur (≤1.15px) that clears as the reel lands. Typing never animates; `prefers-reduced-motion` gets a hard swap.
- **The sidebar highlight is one pill.** `.side-active` is a single absolutely positioned span inside `.side-scroll`; `translateY` and `height` come from the active row's rect, so the highlight glides 260ms instead of blinking from row to row. The active section is chosen by geometry (the last section whose top has passed the 96px band), not by the order intersection callbacks arrive. The first paint is instant (`data-instant`), a click places the pill at its destination immediately, and the pill is locked until the smooth scroll stops — the page scrolling past fifteen sections never drags the highlight with it.
- **Dates are typed as often as clicked.** `parseDateString()` reads `2026-03-12`, `12/03/2026`, `12.3.26`, `12 Mar 2026`, `March 12, 2026`, `12th of March`, `12032026`, `today`, `tomorrow`, a weekday name or a bare day. Typing a valid date flips the month, marks the day, and Enter commits it. While a range's second point is unpicked, hovering paints the band `data-preview` and writes the same range into the field. Opening the field again lands on the selection it already shows, and either endpoint is a handle: press it, drag, release — the band and the field text preview live and the click that would follow is swallowed.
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
| 6 | Icons drifted off centre | Nudges added one component at a time | One contract: the svg box is the centre — `translate: 0` on every `.icon` |
| 7 | Preview tiles touch | Margins on children | Tiles are grid items; gutter is `gap: 16px` |
| 8 | Whole layout pushed aside | Sidebar placed in the grid | Sidebar is a flex sibling; fixed only under 1080px |
| 9 | Slider did nothing | No pointer capture | `setPointerCapture`, pointermove on the thumb, snap to step |
| 10 | Calendar half-built | Month view only | Month/year picker, outside days, today dot, arrows/Home/End, range band |
| 11 | Table lost its sort state | Class-based state cleared on re-render | State lives in `tableState`; headers derive from it |
| 12 | Focus lost after closing a layer | No opener stored | The layer keeps `opener` and restores focus on close |
| 13 | Two popups on one trigger | Open path did not check the stack | `openAnchored` closes an existing layer with the same opener (tooltips excluded) |
| 14 | Popups outlived the dialog | `closeLayer` removed one node | A modal closes the layers stacked above it |
| 15 | Every field showed a double outline | Global `:focus-visible { box-shadow: ring }` plus a 1px border | One rule per control class; see the focus contract above |
| 16 | Panel pinned to the viewport edge while scrolling | `place()` clamped `top` to the viewport | No vertical clamp for anchored layers; `followAnchors()` dismisses instead |
| 17 | Toasts piled up on repeat actions | Every call appended a node | `toast({ id })` updates in place, height and opacity morphed |
| 18 | Icons jumped when a dialog opened | `overflow: hidden` removed the classic scrollbar | `html { scrollbar-gutter: stable }` |
| 19 | Avatars rendered as wide ovals | `.menu-item > span` set `flex: 1 1 auto` on every span, avatar included | Avatar spans are excluded and pinned `flex: none` |
| 20 | Switches only responded to clicks | No pointer path | Pointer capture drag inside a 7px threshold, `--knob-x` while dragging, spring snap after |
| 21 | Tooltip stayed after the click, and stacked | `focusin` opened one on every mouse press and nothing closed it; `pointerover` overwrote the live reference | One `closeTooltip()`: 500ms open, dismissed on press, scroll, Escape/Tab, focus loss or any other surface |
| 22 | `⌘K` poked through the search pill | The trigger was a shrinkable flex item and the keycap could not shrink | `flex: none` on the trigger, `min-width: 0` + `white-space: nowrap` on `.kbd`, trigger folds to its icon under 1060px |
| 23 | Affixes read smaller than the typed text | `.input-affix` was an 11.5px caption next to a 13px input | Affix inherits the input size — 13px, same line-height |
| 24 | Seat count could not be typed | The stepper input shipped `readonly` | A real input: digits only, clamped to `min`/`max`, `↑`/`↓` step it, both ends disable at the limit |
| 25 | Slider value could not be typed | The value was a `<span>` readout | A real input per thumb, clamped and snapped, repainting the track on commit |
| 26 | Native scrollbars inside a custom system | Only `.scroll` was styled — the page, code blocks and table kept the OS bar | `*` `scrollbar-width/color` plus global `::-webkit-scrollbar` rules: one thumb, transparent track, 3px transparent border |
| 27 | Header select-all lost its dash | The box only carried the check glyph, so `:indeterminate` had nothing to show | `hydrateIcons()` appends the `minus` icon to every `.check-box`, and the indeterminate rules swap the check out for it — one glyph everywhere, never a drawn bar |
| 28 | Sorting replayed a per-row fade | `animation: row-in` on every `tr`, replayed with a 14ms stagger on each sort | Animation removed; FLIP — measure, reorder, animate the transform 260ms. Respects `prefers-reduced-motion` |
| 29 | Keys typed as characters | `⌘ ↵ ⇧ ← →` were text glyphs — they sit on a different baseline in every font and turn to tofu in the wrong one | Every key in a keycap is a sprite symbol (`#i-command`, `#i-shift`, `#i-corner-down-left`, `#i-arrow-*`); only letters stay text |
| 30 | An error turned blue when focused | `.input:focus-within` sat later in the sheet than `[data-invalid="true"]`, so the border returned to `--primary` under the pointer | The hazard token owns every state: border stays `--danger` on hover and focus, halo mixed from the same token |
| 31 | Numbers teleported | The stepper and slider readouts were rewritten in place, so +1 looked identical to +100 | `rollNumber()`: one vertical reel per digit behind the control's clipped window — only the digits that changed move, a reel in flight is retargeted (never restarted, never blanked), motion blur ≤1.15px, 95–260ms, reduced-motion aware |
| 32 | The sidebar highlight blinked | The active row was a background painted per link; it appeared under one row and vanished from the old one, and jumped once on first paint | One `.side-active` pill rides between rows; geometry picks the row; a click owns the pill until the scroll settles |

## Adding a component

1. Put markup under the matching `<section id>` inside a `.tiles` grid, in a `.tile` with a `.tile-title`.
2. Style it in the component block, not inline. Reuse tokens; if a value repeats three times, promote it to a custom property.
3. Wire behaviour in the IIFE with an `init*` function that is idempotent (`if (node.dataset.wired) return`).
4. Route any floating surface through `openAnchored()` or `openModal()` so dismissal, Escape, focus trap, stacking and repositioning are inherited.
5. Give every glyph a fixed box. If a control's label or icon can change, reserve the width first.
6. Add a row to the registry only when you fix a class of bug, not a one-off tweak.

## Verify before you hand it back

```js
// paste in the console of the open file
const errs = [];
window.addEventListener('error', e => errs.push(e.message));
document.querySelectorAll('[data-i]').length;                    // 0 — every icon hydrated
document.querySelectorAll('select,input[type=range],input[type=date],progress').length; // 0 — no native controls
document.querySelectorAll('.cal-cell').length;                  // 42 per calendar
[...document.querySelectorAll('use')].filter(u => !document.getElementById(u.getAttribute('href').slice(1))).length; // 0 — no dangling symbol
errs;                                                            // [] — nothing threw during init
```

Then by hand:

- Click the same trigger three times: exactly one panel, then none, then one.
- Open the invite dialog, open its role select, then press Escape: the dialog and the select both disappear.
- Scroll with a select open: the panel tracks the trigger and dismisses once the trigger leaves the viewport.
- Click the undo toast twice: one toast, morphed. Press Ctrl/⌘+Z: the standing action fires.
- Press Undo on an action toast: the same card becomes the result, with no second toast and no jump.
- Slide the pointer from the gear to the bell without leaving the topbar: exactly one tooltip, and it reads the button you stopped on.
- Open the range field and drag an endpoint two weeks out: the band follows the pointer, the field text follows, one commit on release.
- Hover the gear, press it, then move away: exactly one tooltip appeared, and none is left after the click.
- Type `12 mar 2026` into the date field and press Enter: March is on screen, the 12th is committed.
- Type `9` into the seats stepper, then press `→`: the value is 10 and the slider/pill agree.
- Drag a switch knob left and right: it flips past the threshold and snaps without a second toggle.
- Open a dialog and watch a fixed toolbar icon: it must not move sideways.

## Known limits

- Fonts load from the network on first paint; the sprite is inlined, so icons never reflow.
- The calendar is Monday-first and English-only; `DOW` and `MONTHS` are the extension points.
- Table sorting is client-side over the rendered rows; wire `applySort` to a request when rows come from a server.
- `followAnchors()` listens on `window` with capture, so a page that scrolls a nested container also keeps panels placed.
- The markdown reader in `renderMarkdown()` covers headings, bullets, ordered lists, tables, fenced blocks, bold, links and inline code. It is a reader, not a renderer: raw HTML in the document is escaped on purpose.
- Both panels in the agents section are capped at 520px so the two tiles keep the same height; the document fills its tile instead of leaving dead space.
