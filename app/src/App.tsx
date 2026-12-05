import { useEffect } from "react";
import type { ReactElement } from "react";
import { initLedger, remountLedger } from "./lib/ledger";
import { navigate, useRoute, type Route } from "./lib/router";
import { docBySlug } from "./lib/site";
import Sidebar from "./components/Sidebar";
import Topbar, { type Crumb } from "./components/Topbar";
import Footer from "./components/Footer";
import { Home } from "./pages/Home";
import ComponentsGallery from "./pages/ComponentsGallery";
import IconsPage from "./pages/IconsPage";
import NotFound from "./pages/NotFound";
import GettingStarted from "./pages/docs/GettingStarted";
import ComponentApi from "./pages/docs/ComponentApi";
import FoundationsDoc from "./pages/docs/FoundationsDoc";
import Theming from "./pages/docs/Theming";
import Accessibility from "./pages/docs/Accessibility";
import Changelog from "./pages/docs/Changelog";

const DOC_PAGES: Record<string, () => ReactElement> = {
  "getting-started": GettingStarted,
  components: ComponentApi,
  foundations: FoundationsDoc,
  theming: Theming,
  accessibility: Accessibility,
  changelog: Changelog,
};

function crumbsFor(route: Route): Crumb[] {
  if (route.path === "/") return [{ label: "Ledger", to: "/" }, { label: "Home" }];
  if (route.path === "/components") return [{ label: "Ledger", to: "/" }, { label: "Components" }];
  if (route.path === "/icons") return [{ label: "Ledger", to: "/" }, { label: "Icons" }];

  const doc = docBySlug(route.path.replace(/^\/docs\//, ""));
  if (doc) {
    return [
      { label: "Ledger", to: "/" },
      { label: "Documentation", to: "/docs/getting-started" },
      { label: doc.title },
    ];
  }
  return [{ label: "Ledger", to: "/" }, { label: "Not found" }];
}

function Page({ route }: { route: Route }) {
  const onGallery = route.path === "/components";
  const slug = route.path.replace(/^\/docs\//, "");
  const Doc = DOC_PAGES[slug];
  const known = onGallery || route.path === "/" || route.path === "/icons" || Boolean(Doc);

  return (
    <>
      {route.path === "/" ? <Home /> : null}
      {route.path === "/icons" ? <IconsPage /> : null}
      {Doc ? <Doc /> : null}
      {known ? null : <NotFound />}
      {/* The gallery keeps the behaviour layer's wiring: the engine mounts once,
          so the route cache hides the tree instead of unmounting it. It renders
          last so the active page always owns the first heading. */}
      <div className="route-cache" hidden={!onGallery}>
        <ComponentsGallery />
      </div>
    </>
  );
}

export default function App() {
  const route = useRoute();

  /* the behaviour layer owns everything with an id in index.html; it mounts once */
  useEffect(() => {
    initLedger();
  }, []);

  /* the engine asks for a route change; React owns the hash */
  useEffect(() => {
    const onNavigate = (event: Event) => {
      const detail = (event as CustomEvent<{ path?: string }>).detail;
      if (detail && detail.path) navigate(detail.path);
    };
    const onGo = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail && detail.id) navigate("/components#" + detail.id);
    };
    window.addEventListener("ledger:navigate", onNavigate);
    window.addEventListener("ledger:go", onGo);
    return () => {
      window.removeEventListener("ledger:navigate", onNavigate);
      window.removeEventListener("ledger:go", onGo);
    };
  }, []);

  /* a new route mounts fresh DOM: rewire it and start at the top */
  useEffect(() => {
    remountLedger();
    const frame = requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => cancelAnimationFrame(frame);
  }, [route.path]);

  /* an anchor keeps the page, only the scroll position moves */
  useEffect(() => {
    if (!route.anchor) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(route.anchor as string);
      if (target) target.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [route.full]);

  useEffect(() => {
    const crumbs = crumbsFor(route);
    document.title = crumbs[crumbs.length - 1].label + " · Ledger UI";
  }, [route.path]);

  return (
    <div className="app">
      <Sidebar route={route} />
      <div className="main">
        <Topbar crumbs={crumbsFor(route)} />
        <main className="content" id="top">
          <div className="content-inner">
            <Page route={route} />
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
