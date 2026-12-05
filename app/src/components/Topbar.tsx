import { Fragment } from "react";
import { Icon } from "./ui";

export type Crumb = { label: string; to?: string };

export default function Topbar({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <header className="topbar">
      <button className="btn btn--icon btn--sm menu-btn" data-variant="ghost" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <Icon name="panel-left" />
      </button>

      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map((crumb, i) => (
          <Fragment key={crumb.label + i}>
            {i > 0 && <Icon name="chevron-right" />}
            {crumb.to ? <a href={"#" + crumb.to}>{crumb.label}</a> : <span className="here">{crumb.label}</span>}
          </Fragment>
        ))}
      </nav>

      <div className="topbar-actions">
        <button className="search-trigger" data-command-open aria-label="Search the site">
          <Icon name="search" />
          <span>Search</span>
          <span className="kbd">
            <Icon name="command" />
            <span className="kbd-key">K</span>
          </span>
        </button>
        <button className="btn btn--icon btn--sm" data-variant="ghost" data-menu="bell-menu" aria-haspopup="menu" aria-expanded="false" aria-label="Notifications" style={{ position: "relative" }}>
          <Icon name="bell" />
          <span style={{ position: "absolute", top: "4px", right: "5px", width: "5px", height: "5px", borderRadius: "50%", background: "var(--danger)", boxShadow: "0 0 0 1.5px var(--background)" }} />
        </button>
        <button className="btn btn--icon btn--sm" data-variant="ghost" data-theme-toggle aria-label="Toggle theme" data-tooltip="Toggle theme">
          <span className="ico" data-theme-icon="light"><Icon name="sun" /></span>
          <span className="ico" data-theme-icon="dark" hidden><Icon name="moon" /></span>
        </button>
      </div>
    </header>
  );
}
