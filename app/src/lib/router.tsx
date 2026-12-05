import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

export type Route = { path: string; anchor: string; full: string };

/** "#/docs/theming#tokens" → { path: "/docs/theming", anchor: "tokens" } */
export function parseHash(hash: string): Route {
  const raw = (hash || "").replace(/^#/, "");
  const [rawPath, anchor = ""] = raw.split("#");
  let path = rawPath || "/";
  if (!path.startsWith("/")) path = "/" + path;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return { path, anchor, full: raw || "/" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const sync = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", sync);
    sync();
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return route;
}

export function navigate(to: string): void {
  const clean = to.startsWith("#") ? to.slice(1) : to;
  const next = "#" + (clean.startsWith("/") ? clean : "/" + clean);
  if (window.location.hash === next) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  window.location.hash = next;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children?: ReactNode };

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={"#" + to} {...rest}>
      {children}
    </a>
  );
}
