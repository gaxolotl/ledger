import DocLayout, { DocSection, Note } from "./DocLayout";
import CodeBlock from "../../components/CodeBlock";
import { Badge, Button, Card, Field, Icon, Input, SwitchRow } from "../../components/ui";

const FILES = [
  { name: "src/components/ui/", role: "The component set", note: "Button, Badge, Field, Card, Section, Icon …" },
  { name: "src/styles/ledger.css", role: "Tokens and every rule", note: "one stylesheet, both themes" },
  { name: "src/lib/ledger.ts", role: "The behaviour layer", note: "layers, selects, calendar, table, spy" },
  { name: "index.html", role: "Shell islands", note: "#layer-root, .toast-region, dialog templates" },
  { name: "lucide-react", role: "The icon dependency", note: "2,181 glyphs, tree-shaken per import" },
];

export default function GettingStarted() {
  return (
    <DocLayout
      slug="getting-started"
      title="Getting started"
      lede="Two files and one dependency. Copy them in, mount the behaviour layer once, then build screens from the components."
      badges={
        <>
          <Badge tone="primary" dot>5 minutes</Badge>
          <Badge tone="outline" icon="component">12 primitives</Badge>
          <Badge tone="outline" icon="bot">SKILL.md included</Badge>
        </>
      }
    >
      <DocSection id="install" title="Install">
        <p>
          Ledger is source you copy in: a stylesheet, a behaviour layer and a folder of components. React is the
          peer dependency, the icon set is the one runtime package.
        </p>

        <CodeBlock label="install">{'npm install lucide-react\n# then copy src/styles/ledger.css, src/lib/ledger.ts and src/components/ui into your app'}</CodeBlock>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>File</th><th>Role</th><th>Notes</th></tr></thead>
            <tbody>
              {FILES.map((file) => (
                <tr key={file.name}>
                  <td><code>{file.name}</code></td>
                  <td>{file.role}</td>
                  <td className="faint">{file.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          The stylesheet expects three things in the document: a place to portal layers, a place to stack toasts, and
          the dialog templates the behaviour layer clones. Put them beside your root element.
        </p>

        <CodeBlock label="index.html">{'<div id="root"></div>\n<div id="layer-root"></div>\n<div class="toast-region" aria-live="polite"></div>\n\n<!-- optional: dialogs, sheets and popovers the engine clones -->\n<template id="tpl-invite-dialog"> … </template>'}</CodeBlock>

        <Note icon="info">
          The theme is one attribute on <code>&lt;html&gt;</code>. Read it from storage before the first paint so a dark
          reload does not flash white. The boot script is on the <a href="#/docs/theming">Theming</a> page.
        </Note>
      </DocSection>

      <DocSection id="quick-start" title="Quick start">
        <p>
          Mount the behaviour layer once, then use the components. <code>initLedger</code> wires everything that has an id
          in the shell. <code>remountLedger</code> re-runs that wiring after a route change; it is cheap and safe to repeat.
        </p>

        <CodeBlock label="App.tsx">{'import { useEffect } from "react";\nimport { initLedger, remountLedger } from "./lib/ledger";\nimport { Button, Badge } from "./components/ui";\nimport "./styles/ledger.css";\n\nexport default function App() {\n  useEffect(() => { initLedger(); }, []);\n  useEffect(() => { remountLedger(); });\n\n  return (\n    <main className="content-inner">\n      <Badge tone="success" icon="circle-check">Connected</Badge>\n      <Button variant="primary" icon="check">Approve</Button>\n    </main>\n  );\n}'}</CodeBlock>

        <div className="doc-demo" style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <Badge tone="success" icon="circle-check">Connected</Badge>
          <Button variant="primary" icon="check">Approve</Button>
          <span className="tile-note">That is what the file renders.</span>
        </div>
      </DocSection>

      <DocSection id="compose" title="Compose a screen">
        <p>
          Components take props. This is a working form: the field validates, the switch toggles, and the card is the same
          panel the rest of the page uses.
        </p>

        <CodeBlock label="invite">{'<Card title="Invite a teammate" icon="user-plus" action={<Badge tone="primary" dot>Live</Badge>}>\n  <Field label="Work email" htmlFor="email" hint="One invite, never a digest.">\n    <Input id="email" icon="mail" type="email" placeholder="you@studio.com" />\n  </Field>\n\n  <SwitchRow title="Send a welcome email" description="Includes the workspace link." label="Welcome email" />\n\n  <Button variant="primary" icon="send">Send invite</Button>\n</Card>'}</CodeBlock>

        <div className="doc-demo">
          <Card title="Invite a teammate" icon="user-plus" action={<Badge tone="primary" dot>Live</Badge>}>
            <div className="stack">
              <Field label="Work email" htmlFor="gs-email" hint="One invite, never a digest.">
                <Input id="gs-email" icon="mail" type="email" placeholder="you@studio.com" />
              </Field>
              <SwitchRow title="Send a welcome email" description="Includes the workspace link." label="Welcome email" defaultChecked />
              <div className="spread">
                <span className="field-hint">3 of 8 seats used</span>
                <Button variant="primary" icon="send">Send invite</Button>
              </div>
            </div>
          </Card>
        </div>

        <p>
          The <a href="#/docs/components">Component API</a> lists every prop. The <a href="#/components">components page</a> shows
          the states — hover, focus, pressed, disabled, loading, invalid — side by side.
        </p>
      </DocSection>

      <DocSection id="contracts" title="The contracts">
        <p>
          The components are the API, and the stylesheet is driven by attributes, so a component you write by hand picks up
          the same styles. Four rules cover it:
        </p>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Contract</th><th>Where it lives</th><th>Why</th></tr></thead>
            <tbody>
              <tr><td>Palette</td><td><code>--surface</code>, <code>--foreground</code>, <code>--primary</code> …</td><td>A theme is a block of variables, never a component edit.</td></tr>
              <tr><td>Variants</td><td><code>data-variant</code> on buttons and badges</td><td>One rule block per intent; no modifier-class soup.</td></tr>
              <tr><td>State</td><td><code>data-state</code>, <code>aria-checked</code>, <code>aria-pressed</code>, <code>data-invalid</code></td><td>The same attribute drives styling and assistive tech.</td></tr>
              <tr><td>Layers</td><td><code>#layer-root</code>, <code>.toast-region</code></td><td>Positioned from measured rects, so nothing clips.</td></tr>
            </tbody>
          </table>
        </div>

        <Note icon="triangle-alert">
          Two things break easily. Do not remove <code>#layer-root</code>. Do not set{" "}
          <code>transform</code> on a button: the press contract owns it. That contract shrinks the painted frame by 1.5%
          and lays a 9% wash over it, while the glyph and label keep their box.
        </Note>
      </DocSection>

      <DocSection id="next" title="Next steps">
        <ul>
          <li><a href="#/docs/components">Component API</a> — props, defaults and live examples.</li>
          <li><a href="#/icons">Icons</a> — all 2,181 glyphs, searchable, copy on click.</li>
          <li><a href="#/docs/foundations">Foundations</a> — the token set and both palettes.</li>
          <li><a href="#/docs/theming">Theming</a> — a custom palette in one block.</li>
          <li><a href="#/docs/accessibility">Accessibility</a> — what is guaranteed, and the keyboard map.</li>
        </ul>
        <p className="tile-note">
          Agents get the same contracts in <code>SKILL.md</code>, with the traps and a regression table.{" "}
          <Icon name="bot" style={{ verticalAlign: "-2px" }} /> It sits on the components page under "For agents".
        </p>
      </DocSection>
    </DocLayout>
  );
}
