import {
  memo,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ICON_TOTAL } from "../lib/site";
import { Badge, Button, Icon, Input } from "../components/ui";

type Entry = { name: string; label: string; C: any };

/** Search the whole lucide set: the page pulls lucide-react on its own route. */
const kebab = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

/** One cell, memoised: typing filters the list, it never re-renders the 2,181 survivors. */
const IconCell = memo(function IconCell({ entry }: { entry: Entry }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  function copy() {
    const snippet = '<Icon name="' + entry.label + '" />';
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(snippet).catch(() => {});
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button
      type="button"
      className={"icon-cell" + (copied ? " is-copied" : "")}
      data-tooltip={copied ? "Copied" : entry.label}
      aria-label={copied ? "Copied " + entry.label : entry.label}
      onClick={copy}
    >
      <entry.C
        className="icon"
        strokeWidth={1.5}
        aria-hidden="true"
        focusable="false"
      />
    </button>
  );
});

export default function IconsPage() {
  const [mod, setMod] = useState<Record<string, any> | null>(null);
  const [query, setQuery] = useState("");
  const [failed, setFailed] = useState(false);
  const deferred = useDeferredValue(query);

  useEffect(() => {
    let alive = true;
    import("lucide-react")
      .then((m) => alive && setMod(m as Record<string, any>))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const all = useMemo<Entry[]>(() => {
    if (!mod || !mod.icons) return [];
    return Object.keys(mod.icons)
      .map((name) => ({ name, label: kebab(name), C: mod[name] }))
      .filter(
        (entry) =>
          entry.C &&
          (typeof entry.C === "object" || typeof entry.C === "function"),
      );
  }, [mod]);

  const matches = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (entry) =>
        entry.label.includes(q) || entry.name.toLowerCase().includes(q),
    );
  }, [all, deferred]);

  return (
    <div className="icons-page">
      <header className="page-head">
        <span className="overline">Library</span>
        <div className="page-head-row">
          <h1>Icons</h1>
          <div className="page-actions">
            <a className="btn" data-variant="outline" href="#/docs/components">
              <Icon name="component" />
              Component API
            </a>
          </div>
        </div>
        <p className="lede">
          Every icon in <code>lucide-react</code>, {ICON_TOTAL} of them,
          rendered by the same <code>Icon</code> component the site uses. Click
          to copy JSX.
        </p>
      </header>

      <div className="icons-toolbar" id="icon-search">
        <Input
          id="icon-search-field"
          icon="search"
          className="icons-search"
          placeholder="Search icons…"
          aria-label="Search icons"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="field-hint">
          {!all.length
            ? "loading…"
            : deferred.trim()
              ? matches.length.toLocaleString() +
                (matches.length === 1 ? " match" : " matches")
              : all.length.toLocaleString() + " icons"}
        </span>
        <div className="row" style={{ marginLeft: "auto" }}>
          {query ? (
            <Button
              size="sm"
              variant="outline"
              icon="x"
              onClick={() => setQuery("")}
            >
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      {failed ? (
        <div className="empty-note">
          <Icon name="triangle-alert" />
          <strong>The icon package did not load</strong>
          <span>Run the install step from Getting started, then reload.</span>
        </div>
      ) : null}

      <div className="icon-grid icon-grid--page" id="icon-catalogue">
        {matches.map((entry) => (
          <IconCell key={entry.name} entry={entry} />
        ))}
      </div>

      {!failed && matches.length === 0 && all.length ? (
        <div className="empty-note">
          <Icon name="search" />
          <strong>No icon matches “{deferred}”</strong>
          <span>Try a shorter word: “arrow”, “file”, “user”.</span>
        </div>
      ) : null}
    </div>
  );
}
