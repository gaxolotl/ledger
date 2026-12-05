import DocLayout, { DocSection, Note } from "./DocLayout";
import CodeBlock from "../../components/CodeBlock";
import { Avatar, Badge, Button, Card, Chip, Field, Icon, Input, Kbd, Section, SwitchRow } from "../../components/ui";

const ROW = { display: "flex", flexWrap: "wrap" as const, alignItems: "center", gap: 8 };

export default function ComponentApi() {
  return (
    <DocLayout
      slug="components"
      title="Component API"
      lede="Everything the site is built from lives in src/components/ui. Import from the barrel, pass props, and the markup arrives with its contracts attached."
      badges={
        <>
          <Badge tone="primary" dot>TypeScript</Badge>
          <Badge tone="outline" icon="component">12 primitives</Badge>
          <Badge tone="outline" icon="package">src/components/ui</Badge>
        </>
      }
    >
      <DocSection id="button" title="Button">
        <p>
          One component for every action. A press shrinks the painted frame by 1.5% and lays a 9% wash of the text colour
          over it. The glyph and the label keep their size, so a button never moves its own content. <code>ButtonLink</code> renders the same shell as an anchor and takes <code>to</code> without the
          leading <code>#</code>.
        </p>
        <div className="doc-demo" style={ROW}>
          <Button variant="primary" icon="check">Approve</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline" icon="download">Export</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" icon="trash-2">Delete</Button>
          <Button variant="primary" loading>Saving</Button>
        </div>
        <CodeBlock label="button">{'<Button variant="primary" icon="check">Approve</Button>\n<Button variant="outline" icon="download">Export</Button>\n<Button variant="danger" size="sm" icon="trash-2">Delete</Button>\n<ButtonLink to="/docs/components" variant="outline" iconRight="arrow-right">Read on</ButtonLink>'}</CodeBlock>
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Prop</th><th>Type</th><th>Default</th></tr></thead>
            <tbody>
              <tr><td><code>variant</code></td><td>primary · secondary · outline · ghost · danger · danger-soft · link</td><td>secondary</td></tr>
              <tr><td><code>size</code></td><td>sm · md · lg · icon</td><td>md</td></tr>
              <tr><td><code>icon</code> / <code>iconRight</code></td><td>kebab-case icon name</td><td>—</td></tr>
              <tr><td><code>block</code></td><td>boolean</td><td>false</td></tr>
              <tr><td><code>loading</code></td><td>boolean, spins the icon and blocks presses</td><td>false</td></tr>
            </tbody>
          </table>
        </div>
        <Note icon="info">
          <code>size="icon"</code> needs an <code>aria-label</code>. <code>IconButton</code> does both at once — it sets the
          label and the tooltip.
        </Note>
      </DocSection>

      <DocSection id="icon" title="Icon">
        <p>
          <code>Icon</code> reads from a registry of lucide-react components, so only the glyphs this site imports end up in
          the bundle. Names are kebab-case and match the sprite ids the behaviour layer hydrates.
        </p>
        <div className="doc-demo" style={ROW}>
          <Icon name="search" /><Icon name="layers" /><Icon name="command" /><Icon name="check" /><Icon name="triangle-alert" style={{ color: "var(--warning)" }} />
        </div>
        <CodeBlock label="icon">{'import { Icon } from "../components/ui";\n\n<Icon name="layers" />\n<Icon name="triangle-alert" size={18} style={{ color: "var(--warning)" }} />'}</CodeBlock>
        <p className="doc-note">
          The full catalogue lives on the <a href="#/icons">Icons page</a>: 2,181 glyphs, searchable, copy on click.
        </p>
      </DocSection>

      <DocSection id="badge" title="Badge & Avatar">
        <p>Status and identity in the five semantic tones. Neither one grows with its text.</p>
        <div className="doc-demo" style={ROW}>
          <Badge tone="primary" dot>In review</Badge>
          <Badge tone="success" icon="circle-check">Passing</Badge>
          <Badge tone="warning" icon="clock">Queued</Badge>
          <Badge tone="danger" icon="triangle-alert">Blocked</Badge>
          <Badge tone="outline">Archived</Badge>
          <Avatar initials="AR" tone={1} />
          <Avatar initials="MO" tone={2} size="sm" />
          <Avatar initials="JP" tone={3} size="lg" />
        </div>
        <CodeBlock label="badge">{'<Badge tone="success" icon="circle-check">Passing</Badge>\n<Avatar initials="AR" tone={1} size="lg" title="Amara Rossi" />'}</CodeBlock>
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Prop</th><th>Type</th><th>Default</th></tr></thead>
            <tbody>
              <tr><td><code>tone</code></td><td>primary · success · warning · danger · outline</td><td>plain</td></tr>
              <tr><td><code>dot</code> / <code>icon</code></td><td>boolean / icon name</td><td>—</td></tr>
              <tr><td><code>initials</code></td><td>two characters, on <code>Avatar</code></td><td>—</td></tr>
              <tr><td><code>size</code></td><td>sm · md · lg · xl</td><td>md</td></tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="field" title="Field & Input">
        <p>
          <code>Field</code> owns the label, the hint and the id wiring; <code>Input</code> owns the frame, the leading icon
          and the invalid state. Both keep the native element, so keyboards and password managers keep working.
        </p>
        <div className="doc-demo" style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
          <Field label="Work email" htmlFor="api-email" hint="We send one invite, never a digest.">
            <Input id="api-email" icon="mail" type="email" placeholder="you@studio.com" />
          </Field>
          <Field label="Slug" htmlFor="api-slug" hint="Spaces become hyphens." hintTone="danger">
            <Input id="api-slug" icon="hash" defaultValue="two words" invalid />
          </Field>
        </div>
        <CodeBlock label="field">{'<Field label="Work email" htmlFor="email" hint="One invite, never a digest.">\n  <Input id="email" icon="mail" type="email" placeholder="you@studio.com" />\n</Field>'}</CodeBlock>
      </DocSection>

      <DocSection id="switch" title="Switch & Chip">
        <p>
          Both are <code>button</code> elements with real <code>aria-checked</code> / <code>aria-pressed</code> state. The
          behaviour layer flips the attribute, so the styling follows without a re-render.
        </p>
        <div className="doc-demo">
          <SwitchRow title="Send a welcome email" description="Includes the workspace link." defaultChecked label="Send a welcome email" />
          <div className="row" style={{ marginTop: 10 }}>
            <Chip pressed icon="filter">Design</Chip>
            <Chip>Engineering</Chip>
            <Chip>Research</Chip>
          </div>
        </div>
        <Note icon="triangle-alert">
          <code>Chip</code> is uncontrolled by design: for state that React must own, render <code>Button</code>s and drive
          <code>variant</code> from state instead.
        </Note>
      </DocSection>

      <DocSection id="card" title="Card & Section">
        <p>
          <code>Card</code> is the demo panel; <code>Section</code> is a page chapter with the anchor id the sidebar spy
          watches. <code>flush</code> drops the body padding for tables and lists.
        </p>
        <div className="doc-demo">
          <Card title="Threads" icon="inbox" action={<Badge tone="outline">3</Badge>} note="Grouped by the label they share.">
            <p className="tile-note" style={{ margin: 0 }}>Every card on this site is this component.</p>
          </Card>
        </div>
        <CodeBlock label="card">{'<Section id="threads" title="Threads" description="Grouped by label.">\n  <Card title="Inbox" icon="inbox" action={<Badge tone="outline">3</Badge>}> … </Card>\n</Section>'}</CodeBlock>
      </DocSection>

      <DocSection id="layout" title="Layout helpers">
        <p>
          Spacing comes from six utilities rather than ad-hoc margins: <code>stack</code> (12px column), <code>stack-sm</code>
          (8px), <code>row</code> (8px wrap row), <code>spread</code> (both ends), <code>tiles</code> and{" "}
          <code>tiles-2</code> (auto-fit grids). <code>Kbd</code> renders a key cap, and <code>ledgerToast</code> raises the
          library toast from anywhere.
        </p>
        <div className="doc-demo" style={ROW}>
          <Kbd icon="command" /><Kbd>K</Kbd>
          <span className="tile-note">and <code>EmptyState</code> for the zero case.</span>
        </div>
        <CodeBlock label="toast">{'import { ledgerToast } from "../lib/ledger";\n\nledgerToast({ title: "Invite sent", description: "Seven days to accept.", tone: "success" });'}</CodeBlock>
      </DocSection>
    </DocLayout>
  );
}
