import DocLayout, { DocSection } from "./DocLayout";
import { Badge } from "../../components/ui";

export default function Changelog() {
  return (
    <DocLayout
      slug="changelog"
      title="Changelog"
      lede="What changed, why, and which contract it touched."
      badges={
        <>
          <Badge tone="primary" dot>Current: 2.0.0</Badge>
          <Badge icon="clock">Newest first</Badge>
        </>
      }
    >
      <DocSection id="v2" title="2.0.0 — the site">
        <div className="doc-log">
          <div className="doc-log-head">
            <span className="badge" data-tone="success"><span className="badge-dot"></span>Stable</span>
            <strong>Ledger UI becomes a library site</strong>
          </div>
          <ul>
            <li><strong>Added</strong> the component set in <code>src/components/ui</code> — <code>Button</code>, <code>Badge</code>, <code>Avatar</code>, <code>Field</code>, <code>Input</code>, <code>Switch</code>, <code>Chip</code>, <code>Card</code>, <code>Section</code>, <code>Icon</code> — so a screen is composed from props.</li>
            <li><strong>Added</strong> <code>lucide-react</code> as the icon dependency: 2,181 glyphs rendered as real components, with the whole set searchable and copyable on the <a href="#/icons">Icons page</a>.</li>
            <li><strong>Added</strong> a Component API page — every primitive with its props, defaults and a live example.</li>
            <li><strong>Changed</strong> the home page into a working sample: the invite form validates the email, the role picker drives the hint, the list and the toast layer answer.</li>
            <li><strong>Changed</strong> the scroll spy to follow every route, not just the gallery: each page feeds its own "on this page" list, and the pill re-measures on navigation.</li>
            <li><strong>Changed</strong> the press receipt: the painted frame compresses by 1.5% and takes a 9% wash, while the glyph and label inside keep their exact box — nothing in a button moves on press.</li>
            <li><strong>Changed</strong> the command palette to cover the whole site: pages, components and actions in one list.</li>
            <li><strong>Changed</strong> the dependency stance: the stylesheet and behaviour layer stay dependency-free, and <code>lucide-react</code> is the only package beyond React itself.</li>
          </ul>
        </div>
      </DocSection>

      <DocSection id="rc3" title="2.0.0-rc3 — press">
        <div className="doc-log">
          <div className="doc-log-head">
            <span className="badge" data-tone="outline">Behaviour</span>
            <strong>Buttons keep their contents in place</strong>
          </div>
          <ul>
            <li><strong>Changed</strong> the press state of every button that contains an icon: the old <code>scale</code> is gone, replaced by a 9% wash laid over the surface by <code>.btn::after</code>.</li>
            <li><strong>Kept</strong> the slight scale on text-only buttons, where there is nothing to misalign.</li>
            <li><strong>Kept</strong> the hold-to-confirm button untouched — its own fill is the progress indicator.</li>
          </ul>
        </div>
      </DocSection>

      <DocSection id="rc2" title="2.0.0-rc2 — icons">
        <div className="doc-log">
          <div className="doc-log-head">
            <span className="badge" data-tone="outline">Layout</span>
            <strong>Icons centre by layout</strong>
          </div>
          <ul>
            <li><strong>Changed</strong> icon boxes to a fixed 16px grid with <code>translate: 0 0</code>, so optical nudges are no longer needed anywhere.</li>
            <li><strong>Changed</strong> keycaps to trim their text box, which puts the letterform exactly in the middle of the cap.</li>
            <li><strong>Removed</strong> every hand-tuned pixel offset from the stylesheet.</li>
          </ul>
        </div>
      </DocSection>

      <DocSection id="rc1" title="2.0.0-rc1 — React">
        <div className="doc-log">
          <div className="doc-log-head">
            <span className="badge" data-tone="outline">Build</span>
            <strong>React app</strong>
          </div>
          <ul>
            <li><strong>Added</strong> a Vite + React 18 + TypeScript build: 46 primitives under <code>components/ui</code>, one file per section, hash routing.</li>
            <li><strong>Changed</strong> nothing about the stylesheet, the icon geometry, the contracts or the engine.</li>
            <li><strong>Kept</strong> the standalone HTML build in the repository for regressions.</li>
          </ul>
        </div>
      </DocSection>
    </DocLayout>
  );
}
