import DocLayout, { DocSection, Note } from "./DocLayout";

const COLOURS: [string, string, string, string][] = [["--background","#ffffff","#191919","App canvas, page behind the shell"],["--surface","#ffffff","#1f1f1f","Cards, inputs, popovers, menus"],["--sunken","#f7f7f5","#151515","Wells, code blocks, inset areas"],["--muted","#f1f1ef","#242423","Quiet fills, keycaps, chips"],["--hover","#f0f0ee","#2a2a29","Row and button hover"],["--active","#e8e8e5","#333331","Pressed row, selected track"],["--foreground","#1d1d1b","#ededeb","Primary text and icons"],["--secondary-foreground","#6a655e","#a29d95","Supporting text, labels"],["--tertiary-foreground","#9b958d","#726d66","Hints, placeholders, metadata"],["--border","rgba(17,17,17,.09)","rgba(255,255,255,.10)","Hairlines around every surface"],["--border-strong","rgba(17,17,17,.16)","rgba(255,255,255,.19)","Inputs at rest, dividers on hover"],["--primary","#0075de","#4f9fe8","Primary action, focus ring, selection"],["--primary-soft","#eaf3fd","#1b2836","Tint behind primary chips and selected rows"],["--danger","#d1483f","#e2796f","Destructive action, blocking errors"],["--success","#0f7b4f","#63b98b","Confirmation, passing checks"],["--warning","#b26510","#d59a4b","Attention, non-blocking risk"]];

const TYPES = [{"sample":"Ledger UI","size":34,"lh":1.05,"serif":true,"weight":400,"spec":"Display · 34 / 1.05 · Source Serif 4"},{"sample":"Components","size":30,"lh":1.15,"serif":true,"weight":400,"spec":"Heading 1 · 30 / 1.15 · serif"},{"sample":"Primary actions are blue","size":17,"lh":1.3,"serif":false,"weight":600,"spec":"Heading 2 · 17 / 1.3 · 600"},{"sample":"Section title","size":13.5,"lh":1.35,"serif":false,"weight":600,"spec":"Heading 3 · 13.5 / 1.35 · 600"},{"sample":"Body copy sits at 13.5px with a 1.6 line height, which keeps dense tables readable next to prose.","size":13.5,"lh":1.6,"serif":false,"weight":400,"spec":"Body · 13.5 / 1.6 · 400"},{"sample":"Small: table headers, tile notes, badges","size":12,"lh":1.5,"serif":false,"weight":400,"spec":"Small · 12 / 1.5 · 400"},{"sample":"OVERLINE · 11 / .06EM","size":11,"lh":1.4,"serif":false,"weight":500,"spec":"Overline · 11 / 1.4 · 500 · uppercase"},{"sample":"const press = { tint: 0.09 };","size":12,"lh":1.6,"serif":false,"weight":400,"mono":true,"spec":"Mono · 12 / 1.6 · JetBrains Mono"}] as { sample: string; size: number; lh: number; serif: boolean; weight: number; mono?: boolean; spec: string }[];

const SPACES: [string, number][] = [["--space-1",4],["--space-2",8],["--space-3",12],["--space-4",16],["--space-5",20],["--space-6",24],["--space-7",32],["--space-8",48],["--space-9",64]];

const RADII: [string, number][] = [["--radius-xs",3],["--radius-sm",4],["--radius",6],["--radius-md",8],["--radius-lg",12],["--radius-pill",999]];

const ELEVATION: [string, string, string][] = [["--shadow-xs","var(--shadow-xs)","Inline chips, swatches"],["--shadow-sm","var(--shadow-sm)","Buttons, inputs, cards at rest"],["--shadow-md","var(--shadow-md)","Menus, popovers, the command palette"],["--shadow-lg","var(--shadow-lg)","Sheets, side panels"],["--shadow-xl","var(--shadow-xl)","Modals that dim the page behind them"]];

const MOTION: [string, string, string][] = [["--dur-1","90ms","Hover tints, press wash"],["--dur-2","140ms","Release, focus ring growth"],["--dur-3","190ms","Menus, popovers, tab indicator"],["--dur-4","260ms","Sheets, page-level surfaces"]];

export default function FoundationsDoc() {
  return (
    <DocLayout
      slug="foundations"
      title="Foundations"
      lede="Colour, type, spacing, radius, elevation and motion tokens, light next to dark."
      badges={
        <>
          <span className="badge" data-tone="primary"><span className="badge-dot"></span>Stable</span>
          <span className="badge"><i className="ico" data-i="palette"></i>16 colour tokens</span>
          <span className="badge"><i className="ico" data-i="moon"></i>Two palettes, one set of names</span>
        </>
      }
    >
      <DocSection id="colour" title="Colour">
        <p>
          Sixteen tokens cover the whole product, named for the job rather than the colour. A theme can turn
          <code>--primary</code> from blue to oxblood with no component changing. Each swatch reads the live variable, so
          flipping the theme in the top bar flips this table.
        </p>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead>
              <tr><th>Token</th><th>Light</th><th>Dark</th><th>Used for</th></tr>
            </thead>
            <tbody>
              {COLOURS.map(([token, light, dark, use]) => (
                <tr key={token}>
                  <td><code>{token}</code></td>
                  <td className="faint"><span className="doc-swatch" style={{ background: `var(${token})` }}></span>{light}</td>
                  <td className="faint">{dark}</td>
                  <td>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Note icon="palette">
          Hex values belong here and nowhere else. Components mix their hover washes with <code>color-mix()</code> against
          the text colour, so a new palette needs no new hover colours.
        </Note>
      </DocSection>

      <DocSection id="type" title="Type">
        <p>
          A sans for the interface, a serif for titles, a mono for numbers and code. Sizes are fixed pixels instead of a
          fluid scale, which keeps dense tables on a stable rhythm at any viewport.
        </p>

        <div className="doc-type-scale">
          {TYPES.map((row) => (
            <div className="doc-type-row" key={row.spec}>
              <span
                className="doc-type-sample"
                style={{
                  fontSize: row.size,
                  lineHeight: row.lh,
                  fontWeight: row.weight,
                  fontFamily: row.mono ? "var(--font-mono)" : row.serif ? "var(--font-serif)" : "var(--font-sans)",
                }}
              >
                {row.sample}
              </span>
              <span className="doc-type-spec">{row.spec}</span>
            </div>
          ))}
        </div>

        <Note icon="type">
          Tabular numbers are the default in tables, steppers and the slider readout (<code>.tabular</code>), so columns of
          figures line up without a monospace font.
        </Note>
      </DocSection>

      <DocSection id="spacing" title="Spacing">
        <p>
          A four-pixel base with nine steps. Gaps inside a control run 4–8px, padding inside a surface 12–16px, and
          sections sit 28–40px apart. No rule uses a value between steps.
        </p>

        <div className="doc-space-list">
          {SPACES.map(([token, px]) => (
            <div className="doc-space-row" key={token}>
              <code>{token}</code>
              <span className="doc-space-bar" style={{ width: px }}></span>
              <span className="faint tabular">{px}px</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="radius" title="Radius">
        <p>
          Corners stay small: 6px on controls, 8px on cards, 12px on the largest surfaces. The pill radius is for avatars,
          badges and switches only.
        </p>

        <div className="doc-radius-grid">
          {RADII.map(([token, px]) => (
            <div className="doc-radius-item" key={token}>
              <span className="doc-radius-box" style={{ borderRadius: px }}></span>
              <code>{token}</code>
              <span className="faint tabular">{px === 999 ? "999px" : px + "px"}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="elevation" title="Elevation">
        <p>
          Shadows are warm and low contrast. They lift a surface off the page without leaving a grey ring. The two themes
          use different shadow tokens, since a shadow that reads on white disappears on charcoal.
        </p>

        <div className="doc-elev-grid">
          {ELEVATION.map(([token, value, use]) => (
            <div className="doc-elev-item" key={token}>
              <span className="doc-elev-box" style={{ boxShadow: value }}></span>
              <code>{token}</code>
              <span className="faint">{use}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="motion" title="Motion">
        <p>
          Four durations, two curves. Motion shows where a thing came from and stays out of the way of the decision.
          Hover the track to see the entry curve.
        </p>

        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr><th>Token</th><th>Value</th><th>Used for</th></tr></thead>
            <tbody>
              {MOTION.map(([token, value, use]) => (
                <tr key={token}>
                  <td><code>{token}</code></td>
                  <td className="faint tabular">{value}</td>
                  <td>{use}</td>
                </tr>
              ))}
              <tr><td><code>--ease</code></td><td className="faint">cubic-bezier(.2, .8, .2, 1)</td><td>The default for state changes</td></tr>
              <tr><td><code>--ease-out</code></td><td className="faint">cubic-bezier(.16, 1, .3, 1)</td><td>Entrances, sheets, the scroll-spy pill</td></tr>
            </tbody>
          </table>
        </div>

        <div className="doc-motion-track" tabIndex={0} aria-label="Motion demo">
          <span className="doc-motion-dot"></span>
        </div>

        <Note icon="zap">
          <strong>The frame moves, the label does not.</strong> A press shrinks the painted surface by 1.5% and lays a 9%
          wash over it. The glyph and label keep their size and centre because the surface is a pseudo-element, not the
          content box. Reduced motion turns all of it off.
        </Note>
      </DocSection>
    </DocLayout>
  );
}
