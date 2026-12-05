// The site map: one place for every route, label, icon and count the shell needs.
export type NavItem = { path: string; label: string; icon: string };

export type GallerySection = {
  id: string;
  label: string;
  icon: string;
  count: string;
  note: string;
};

export type DocPage = {
  slug: string;
  label: string;
  icon: string;
  title: string;
  lede: string;
};

export type TocEntry = { id: string; label: string };

export const LIBRARY: NavItem[] = [
  { path: "/", label: "Home", icon: "layout-grid" },
  { path: "/components", label: "Components", icon: "layers" },
  { path: "/icons", label: "Icons", icon: "sparkles" },
];

export const GALLERY: GallerySection[] = [
  {
    id: "buttons",
    label: "Buttons",
    icon: "mouse-pointer",
    count: "07",
    note: "variants, sizes, hold to confirm",
  },
  {
    id: "fields",
    label: "Fields",
    icon: "type",
    count: "06",
    note: "inputs, selects, combobox, stepper",
  },
  {
    id: "choice",
    label: "Choice",
    icon: "circle-dot",
    count: "08",
    note: "checkbox, radio, switch, slider",
  },
  {
    id: "date",
    label: "Date picker",
    icon: "calendar",
    count: "02",
    note: "inline calendar, ranged picker",
  },
  {
    id: "table",
    label: "Data table",
    icon: "table",
    count: "04",
    note: "sort, filter, select, row menu",
  },
  {
    id: "surfaces",
    label: "Surfaces",
    icon: "layers",
    count: "11",
    note: "cards, badges, avatars, progress",
  },
  {
    id: "navigation",
    label: "Navigation",
    icon: "panel-left",
    count: "07",
    note: "tabs, segmented, accordion, pager",
  },
  {
    id: "overlays",
    label: "Overlays",
    icon: "maximize",
    count: "08",
    note: "dialog, sheet, menu, popover, toast",
  },
  {
    id: "feedback",
    label: "Feedback",
    icon: "info",
    count: "04",
    note: "alerts, spinner, separators, confirm",
  },
  {
    id: "menus",
    label: "Menus",
    icon: "menu",
    count: "05",
    note: "menubar, context, nav, hover card, drawer",
  },
  {
    id: "form-extras",
    label: "Form extras",
    icon: "list-checks",
    count: "05",
    note: "groups, OTP, items, toggles",
  },
  {
    id: "media-layout",
    label: "Media & layout",
    icon: "image",
    count: "06",
    note: "ratio, carousel, chart, panes, sidebar",
  },
  {
    id: "customize",
    label: "Customize",
    icon: "sliders-horizontal",
    count: "04",
    note: "playground, new props, sizes",
  },
  {
    id: "patterns",
    label: "Patterns",
    icon: "grid",
    count: "03",
    note: "empty state, settings, auth row",
  },
  {
    id: "agents",
    label: "For agents",
    icon: "bot",
    count: "32",
    note: "SKILL.md, rules, regression table",
  },
];

export const DOCS: DocPage[] = [
  {
    slug: "getting-started",
    label: "Getting started",
    icon: "rocket",
    title: "Getting started",
    lede: "Two files and one dependency. Copy them in, mount the behaviour layer once, then build screens from the components.",
  },
  {
    slug: "components",
    label: "Component API",
    icon: "component",
    title: "Component API",
    lede: "Every primitive in components/ui, the props that matter, and a live example of each.",
  },
  {
    slug: "foundations",
    label: "Foundations",
    icon: "palette",
    title: "Foundations",
    lede: "Colour, type, spacing, radius, elevation and motion tokens, light next to dark.",
  },
  {
    slug: "theming",
    label: "Theming",
    icon: "sliders-horizontal",
    title: "Theming",
    lede: "One attribute on <html> swaps the palette. A reskin edits a few variables; no component changes.",
  },
  {
    slug: "accessibility",
    label: "Accessibility",
    icon: "keyboard",
    title: "Accessibility",
    lede: "What the custom controls guarantee to a keyboard and a screen reader, and how to keep those guarantees.",
  },
  {
    slug: "changelog",
    label: "Changelog",
    icon: "clock",
    title: "Changelog",
    lede: "What changed, why, and which contract it touched.",
  },
];

export const DOC_TOC: Record<string, TocEntry[]> = {
  "getting-started": [
    { id: "install", label: "Install" },
    { id: "quick-start", label: "Quick start" },
    { id: "compose", label: "Compose a screen" },
    { id: "contracts", label: "The contracts" },
    { id: "next", label: "Next steps" },
  ],
  components: [
    { id: "button", label: "Button" },
    { id: "icon", label: "Icon" },
    { id: "badge", label: "Badge & Avatar" },
    { id: "field", label: "Field & Input" },
    { id: "switch", label: "Switch & Chip" },
    { id: "card", label: "Card & Section" },
    { id: "layout", label: "Layout helpers" },
  ],
  foundations: [
    { id: "colour", label: "Colour" },
    { id: "type", label: "Type" },
    { id: "spacing", label: "Spacing" },
    { id: "radius", label: "Radius" },
    { id: "elevation", label: "Elevation" },
    { id: "motion", label: "Motion" },
  ],
  theming: [
    { id: "how", label: "How it switches" },
    { id: "scope", label: "What a theme owns" },
    { id: "dark", label: "The dark palette" },
    { id: "custom", label: "A custom theme" },
    { id: "rules", label: "Rules that keep it intact" },
  ],
  accessibility: [
    { id: "focus", label: "Focus" },
    { id: "keyboard", label: "Keyboard" },
    { id: "aria", label: "Roles and state" },
    { id: "motion", label: "Motion" },
    { id: "contrast", label: "Contrast" },
  ],
  changelog: [
    { id: "v2", label: "2.0.0 — the site" },
    { id: "rc3", label: "rc3 — press" },
    { id: "rc2", label: "rc2 — icons" },
    { id: "rc1", label: "rc1 — React" },
  ],
};

/** The "on this page" list for each route; the sidebar spy walks these ids. */
export const PAGE_TOC: Record<string, TocEntry[]> = {
  "/": [
    { id: "sample", label: "Live sample" },
    { id: "principles", label: "What's inside" },
    { id: "components", label: "Components" },
    { id: "docs", label: "Documentation" },
  ],
  "/components": GALLERY.map((section) => ({
    id: section.id,
    label: section.label,
  })),
  "/icons": [
    { id: "icon-search", label: "Search" },
    { id: "icon-catalogue", label: "All icons" },
  ],
};

for (const doc of DOCS) PAGE_TOC["/docs/" + doc.slug] = DOC_TOC[doc.slug];

export function docBySlug(slug: string): DocPage | undefined {
  return DOCS.find((doc) => doc.slug === slug);
}

export const DOC_COUNT = DOCS.length;
export const SECTION_COUNT = GALLERY.length;

/** Count of glyphs lucide-react exports as canonical icons (2025 set). */
export const ICON_TOTAL = "2,181";

/** The one-sentence pitch, reused by the shell and the command palette. */
export const TAGLINE =
  "The UI library you were looking for. Built on React and TypeScript.";
