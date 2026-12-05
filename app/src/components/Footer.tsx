import { Badge } from "./ui";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="spread">
        <span className="tile-note">
          Ledger UI 2.0. React and TypeScript, with the stylesheet, the
          components and the behaviour kept apart.
        </span>
        <div className="row">
          <a href="#/docs/getting-started">
            <Badge tone="outline" icon="rocket">
              Get started
            </Badge>
          </a>
          <a href="#/docs/changelog">
            <Badge tone="outline" icon="clock">
              Changelog
            </Badge>
          </a>
        </div>
      </div>
    </footer>
  );
}
