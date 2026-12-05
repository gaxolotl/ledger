import type { ReactNode } from "react";
import DocLayout, { DocSection, Note } from "./DocLayout";
import { Kbd } from "../../components/ui/kbd";

const KEYS: [ReactNode, string][] = [
  [
    <><Kbd icon="command" /><Kbd>K</Kbd><span className="faint">/</span><Kbd>Ctrl</Kbd><Kbd>K</Kbd></>,
    "Opens the command palette from anywhere. Arrows move, Enter runs, Esc closes.",
  ],
  [<><Kbd>Tab</Kbd><Kbd>Shift</Kbd><Kbd>Tab</Kbd></>, "Moves through controls in DOM order. Floating layers trap focus while open."],
  [<><Kbd>Space</Kbd><Kbd>Enter</Kbd></>, "Toggles the focused control, opens a menu, activates the focused option."],
  [<><Kbd icon="arrow-up" /><Kbd icon="arrow-down" /></>, "Moves inside menus, listboxes, the calendar and the segmented control."],
  [<><Kbd icon="arrow-left" /><Kbd icon="arrow-right" /></>, "Moves between tabs and between days or months in the picker."],
  [<><Kbd>Esc</Kbd></>, "Closes the top layer only. A menu inside a dialog closes first."],
  [<><Kbd>Home</Kbd><Kbd>End</Kbd></>, "Jumps to the first or last option in a menu or a month in the calendar."],
];

const ARIA: [string, string, string][] = [
  ["Switch", "role=\"switch\"", "aria-checked"],
  ["Checkbox", "<input type=checkbox>, visually replaced", "aria-checked (indeterminate supported)"],
  ["Radio group", "role=\"radiogroup\"", "aria-checked on each option"],
  ["Select / combobox", "role=\"listbox\" + aria-activedescendant", "aria-expanded, aria-selected"],
  ["Menu", "role=\"menu\" / role=\"menuitem\"", "aria-haspopup, aria-expanded"],
  ["Dialog", "role=\"dialog\" aria-modal=\"true\"", "aria-labelledby, focus trap, Esc"],
  ["Slider", "role=\"slider\"", "aria-valuemin / max / now / text"],
  ["Tabs", "role=\"tablist\" / role=\"tab\"", "aria-selected, aria-controls"],
  ["Progress", "role=\"progressbar\"", "aria-valuenow, aria-label"],
  ["Toast", "role=\"status\" aria-live=\"polite\"", "Announced once, never re-read"],
];

const CONTRAST: [string, string, string][] = [
  ["Body text on background", "16.9 : 1", "pass"],
  ["Secondary text on background", "5.8 : 1", "pass"],
  ["Tertiary text on background", "3.0 : 1", "metadata only"],
  ["Primary label on primary fill", "4.6 : 1", "pass"],
  ["Danger label on danger fill", "4.5 : 1", "pass"],
  ["Body text on background (dark)", "15.0 : 1", "pass"],
  ["Secondary text (dark)", "6.5 : 1", "pass"],
  ["Tertiary text (dark)", "3.4 : 1", "metadata only"],
];

export default function Accessibility() {
  return (
    <DocLayout
      slug="accessibility"
      title="Accessibility"
      lede="What the custom controls guarantee to a keyboard and a screen reader, and how to keep those guarantees."
      badges={
        <>
          <span className="badge" data-tone="success"><span className="badge-dot"></span>Keyboard complete</span>
          <span className="badge"><i className="ico" data-i="focus"></i>Visible focus ring</span>
          <span className="badge"><i className="ico" data-i="zap"></i>Reduced motion honoured</span>
        </>
      }
    >
      <DocSection id="focus" title="Focus">
        <p>
          Every interactive control draws the same ring: a 2px translucent primary outline set 2px off the edge, on{" "}
          <code>:focus-visible</code>, so a mouse press never shows it. An outline takes no space, so focus never shifts a
          layout.
        </p>
        <p>
          Tabbing through this site walks the top bar, the sidebar, the page and then the footer. Layers take focus when they
          open and return it to the trigger when they close.
        </p>
        <Note icon="focus">
          Reuse that one rule on any new control. Two focus styles on a page look like two products.
        </Note>
      </DocSection>

      <DocSection id="keyboard" title="Keyboard">
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Keys</th><th>What happens</th></tr></thead>
            <tbody>
              {KEYS.map(([keys, what], i) => (
                <tr key={i}><td><span className="row" style={{ gap: 4 }}>{keys}</span></td><td>{what}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="aria" title="Roles and state">
        <p>
          Each control below renders a real element with a real role. State is an attribute, so it reaches the stylesheet
          and assistive tech from the same place.
        </p>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Control</th><th>Role / element</th><th>State</th></tr></thead>
            <tbody>
              {ARIA.map(([control, role, state]) => (
                <tr key={control}>
                  <td><strong>{control}</strong></td>
                  <td><code>{role}</code></td>
                  <td className="faint">{state}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Note icon="keyboard">
          Icons are decorative: every <code>&lt;svg&gt;</code> is <code>aria-hidden</code>, and the accessible name lives on
          the button. Icon-only buttons always carry an <code>aria-label</code>.
        </Note>
      </DocSection>

      <DocSection id="motion" title="Motion">
        <p>
          When <code>prefers-reduced-motion: reduce</code> is set, transitions are dropped, the scroll-spy pill jumps
          instead of gliding, and the hold-to-confirm fill snaps.
        </p>
        <ul>
          <li>Tints and colour changes stay; they are feedback.</li>
          <li>Transforms that move content are removed entirely.</li>
          <li>The number roll in steppers paints its final frame immediately.</li>
        </ul>
      </DocSection>

      <DocSection id="contrast" title="Contrast">
        <p>Measured against the token pairs the library actually renders, in both themes:</p>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Pair</th><th>Ratio</th><th>Verdict</th></tr></thead>
            <tbody>
              {CONTRAST.map(([pair, ratio, verdict]) => (
                <tr key={pair}>
                  <td>{pair}</td>
                  <td className="tabular">{ratio}</td>
                  <td>
                    <span className="badge" data-tone={verdict === "pass" ? "success" : "warning"}>
                      <span className="badge-dot"></span>{verdict === "pass" ? "AA" : "AA for large text"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Note icon="circle-alert">
          Tertiary text sits below 4.5:1 by design. It is for hints, placeholders and timestamps. Keep action labels and
          error messages out of it.
        </Note>
      </DocSection>
    </DocLayout>
  );
}
