import { PAGE_TOC, DOCS, LIBRARY } from "../lib/site";
import type { Route } from "../lib/router";
import { Avatar, Icon } from "./ui";

/**
 * The shell's left column: library pages, documentation, and an "on this page"
 * list for whatever route is open. The pill is React's; the behaviour layer
 * only measures and moves it, so the highlight survives routing.
 */
export default function Sidebar({ route }: { route: Route }) {
  const toc = PAGE_TOC[route.path] || [];

  /* the mobile drawer closes on a tap, which the behaviour layer cannot see
     once the list re-renders per route */
  const closeDrawer = () => {
    document.documentElement.removeAttribute("data-sidebar");
    document.getElementById("nav-toggle")?.setAttribute("aria-expanded", "false");
  };

  return (
    <aside className="sidebar" id="sidebar" aria-label="Sections">
      <a className="brand" href="#/" aria-label="Ledger UI — home" onClick={closeDrawer}>
        <div className="brand-mark"><Icon name="layers" /></div>
        <div>
          <div className="brand-name">Ledger UI</div>
          <div className="brand-meta">v2.0 · design system</div>
        </div>
      </a>

      <nav className="side-scroll scroll" id="side-nav" onClick={closeDrawer}>
        {toc.length ? <span className="side-active" aria-hidden="true" /> : null}

        <div className="side-group">
          <div className="side-label">Library</div>
          {LIBRARY.map((item) => (
            <a key={item.path} className="side-link" href={"#" + item.path} aria-current={route.path === item.path ? "true" : undefined}>
              <Icon name={item.icon} />
              {item.label}
            </a>
          ))}
        </div>

        <div className="side-group">
          <div className="side-label">Documentation</div>
          {DOCS.map((doc) => (
            <a
              key={doc.slug}
              className="side-link"
              href={"#/docs/" + doc.slug}
              aria-current={route.path === "/docs/" + doc.slug ? "true" : undefined}
            >
              <Icon name={doc.icon} />
              {doc.label}
            </a>
          ))}
        </div>

        {toc.length ? (
          <div className="side-group">
            <div className="side-label">On this page</div>
            {toc.map((entry) => (
              <a key={entry.id} className="side-link" href={"#" + route.path + "#" + entry.id} data-spy={entry.id} aria-current="false">
                {entry.label}
              </a>
            ))}
          </div>
        ) : null}
      </nav>

      <div className="side-footer">
        <button className="user-chip" data-menu="user-menu" aria-haspopup="menu" aria-expanded="false">
          <Avatar initials="AR" tone={4} size="sm" />
          <span className="user-meta">
            <span className="user-name">Avery Rhodes</span>
            <span className="user-mail">avery@ledger.studio</span>
          </span>
          <Icon name="chevrons-up-down" style={{ marginLeft: "auto", color: "var(--tertiary-foreground)" }} />
        </button>
      </div>
    </aside>
  );
}
