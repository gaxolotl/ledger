import type { ReactNode } from "react";
import { DOCS } from "../../lib/site";

export type TocEntry = { id: string; label: string };

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <i className={"ico doc-pager-arrow"} data-i={dir === "left" ? "arrow-left" : "arrow-right"}></i>
);

/** The shared frame for every documentation page: header, prose column, sticky contents. */
export default function DocLayout({
  slug,
  title,
  lede,
  badges,
  children,
}: {
  slug: string;
  title: string;
  lede: ReactNode;
  badges?: ReactNode;
  children: ReactNode;
}) {
  const index = DOCS.findIndex((doc) => doc.slug === slug);
  const prev = index > 0 ? DOCS[index - 1] : null;
  const next = index >= 0 && index < DOCS.length - 1 ? DOCS[index + 1] : null;

  return (
    <div className="doc-page">
      <header className="doc-head">
        <span className="overline">Documentation</span>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        {badges ? <div className="meta-row">{badges}</div> : null}
      </header>

      <div className="doc-grid">
        <article className="doc-body">
          {children}

          <nav className="doc-pager" aria-label="Documentation pages">
            {prev ? (
              <a className="doc-pager-link" href={"#/docs/" + prev.slug}>
                <span>Previous</span>
                <strong><Arrow dir="left" />{prev.label}</strong>
              </a>
            ) : <span />}
            {next ? (
              <a className="doc-pager-link doc-pager-link--next" href={"#/docs/" + next.slug}>
                <span>Next</span>
                <strong>{next.label}<Arrow dir="right" /></strong>
              </a>
            ) : <span />}
          </nav>
        </article>
      </div>
    </div>
  );
}

export function DocSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="doc-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Note({ icon = "info", children }: { icon?: string; children: ReactNode }) {
  return (
    <div className="doc-note">
      <i className="ico" data-i={icon}></i>
      <div>{children}</div>
    </div>
  );
}
