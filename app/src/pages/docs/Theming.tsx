import CodeBlock from "../../components/CodeBlock";
import DocLayout, { DocSection, Note } from "./DocLayout";

export default function Theming() {
  return (
    <DocLayout
      slug="theming"
      title="Theming"
      lede="One attribute on <html> swaps the palette. A reskin edits a few variables; no component changes."
      badges={
        <>
          <span className="badge" data-tone="primary"><span className="badge-dot"></span>Set and forget</span>
          <span className="badge"><i className="ico" data-i="moon"></i>Dark included</span>
          <span className="badge"><i className="ico" data-i="database"></i>Persisted per browser</span>
        </>
      }
    >
      <DocSection id="how" title="How it switches">
        <p>
          The palette lives on <code>html[data-theme]</code>. The toggle in the top bar writes the attribute and stores the
          choice under <code>ledger-theme</code>; a small inline script in <code>index.html</code> applies it before the
          first paint, so a dark-mode reload never flashes white.
        </p>

        <CodeBlock label="theme boot script">{`<script>
  try {
    var saved = localStorage.getItem("ledger-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  } catch (e) {}
</script>`}</CodeBlock>

        <p>
          The attribute sits on the document element, so every surface below re-resolves its variables at once. No provider,
          no context, no re-render.
        </p>
      </DocSection>

      <DocSection id="scope" title="What a theme owns">
        <p>A theme is a block of variables. That is the whole interface:</p>

        <ul>
          <li><strong>Surfaces</strong> — <code>--background</code>, <code>--surface</code>, <code>--sunken</code>, <code>--muted</code>, <code>--hover</code>, <code>--active</code>.</li>
          <li><strong>Ink</strong> — <code>--foreground</code>, <code>--secondary-foreground</code>, <code>--tertiary-foreground</code>.</li>
          <li><strong>Lines</strong> — <code>--border</code>, <code>--border-strong</code>.</li>
          <li><strong>Signal</strong> — <code>--primary</code>, <code>--primary-hover</code>, <code>--primary-fg</code>, <code>--primary-soft</code> and the danger, success and warning sets.</li>
          <li><strong>Depth</strong> — the five shadow tokens and <code>--ring</code> for focus.</li>
        </ul>

        <p>
          Radius, spacing, type and duration are structural. They do not need per-theme values.
        </p>
      </DocSection>

      <DocSection id="dark" title="The dark palette">
        <p>
          Dark is its own palette, not an inversion. Surfaces step <em>up</em> from the page (<code>#191919</code> →
          <code>#1f1f1f</code> → <code>#242423</code>), borders turn into translucent white, and the signal colours lighten to
          keep their contrast against charcoal.
        </p>

        <CodeBlock label="dark theme">{`html[data-theme="dark"] {
  --background: #191919;
  --surface: #1f1f1f;
  --sunken: #151515;
  --muted: #242423;

  --foreground: #ededeb;
  --secondary-foreground: #a29d95;
  --border: rgba(255, 255, 255, 0.1);

  --primary: #4f9fe8;
  --primary-fg: #0d1116;

  --shadow-md: 0 2px 6px rgba(0, 0, 0, .4), 0 6px 16px rgba(0, 0, 0, .3);
  --ring: 0 0 0 3px color-mix(in srgb, var(--primary) 30%, transparent);
}`}</CodeBlock>

        <Note icon="moon">
          Toggle the theme while you read. Every swatch, table and component here reads the same variables, so the page
          flips in one go.
        </Note>
      </DocSection>

      <DocSection id="custom" title="A custom theme">
        <p>
          Add a block with your own selector and set the same names. This one keeps the structure and swaps the signal colour
          for oxblood. Nothing in the markup changes.
        </p>

        <CodeBlock label="custom theme">{`html[data-theme="oxblood"] {
  --background: #fdfaf9;
  --surface: #ffffff;
  --muted: #f4ecea;
  --border: rgba(60, 20, 16, 0.12);

  --foreground: #241614;
  --secondary-foreground: #6b514c;

  --primary: #8c2f27;
  --primary-hover: #76261f;
  --primary-fg: #fff8f6;
  --primary-soft: #f7e7e4;
}`}</CodeBlock>

        <p>
          Set it like any other theme: <code>document.documentElement.setAttribute("data-theme", "oxblood")</code>. The
          toggle only knows light and dark, so a custom palette is usually applied once at boot from your own settings.
        </p>
      </DocSection>

      <DocSection id="rules" title="Rules that keep it intact">
        <ol>
          <li><strong>Never set a raw colour inside a component.</strong> If a value is missing, add a token.</li>
          <li><strong>Derive, do not duplicate.</strong> Hover washes are <code>color-mix()</code> over the text colour, so they follow any palette.</li>
          <li><strong>Borders are translucent.</strong> A solid hairline looks correct on white and far too bright on charcoal.</li>
          <li><strong>Test both themes before shipping.</strong> A shadow that reads on paper disappears on ink.</li>
        </ol>
        <Note icon="circle-alert">
          Contrast breaks quietly in one place: tertiary text on a tinted surface. Keep that colour for metadata, not for an
          action label.
        </Note>
      </DocSection>
    </DocLayout>
  );
}
