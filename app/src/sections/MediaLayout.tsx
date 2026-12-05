import { AspectRatio, Separator } from "../components/ui/extras";
import {
  BarChart,
  Carousel,
  MiniSidebar,
  Resizable,
  ScrollArea,
} from "../components/ui/media";
import CodeBlock from "../components/CodeBlock";

const SLIDES = [
  {
    title: "One source of truth",
    body: "Tokens feed the components, and the components build the pages.",
    tone: 1 as const,
  },
  {
    title: "Built for the second pass",
    body: "Every state has a drawing before anyone ships it.",
    tone: 3 as const,
  },
  {
    title: "Quiet by default",
    body: "A single accent colour, a single shadow, and borders that stay out of the way.",
    tone: 4 as const,
  },
];

const WEEK = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 9 },
  { label: "Thu", value: 24 },
  { label: "Fri", value: 21 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 3 },
];

const FILES = Array.from({ length: 9 }, (_, index) => ({
  name: [
    "brief.md",
    "tokens.json",
    "hero.png",
    "notes.md",
    "audit.csv",
    "logo.svg",
    "plan.md",
    "copy.md",
    "shots.zip",
  ][index],
  meta: (index + 1) * 120 + " KB",
}));

export default function MediaLayout() {
  return (
    <>
      <section className="section" id="media-layout">
        <div className="section-head">
          <div>
            <h2>Media &amp; layout</h2>
          </div>
          <span className="section-anchor">12</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Aspect ratio</div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 92px",
                gap: 8,
                alignItems: "start",
              }}
            >
              <AspectRatio ratio={16 / 9}>
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    gap: 4,
                    color: "var(--tertiary-foreground)",
                    fontSize: 11,
                  }}
                >
                  <i className="ico" data-i="play"></i>16 : 9
                </span>
              </AspectRatio>
              <AspectRatio ratio={1}>
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    gap: 4,
                    color: "var(--tertiary-foreground)",
                    fontSize: 11,
                  }}
                >
                  <i className="ico" data-i="image"></i>1 : 1
                </span>
              </AspectRatio>
            </div>
            <CodeBlock
              lang="tsx"
              code={
                '<AspectRatio ratio={16 / 9}><img src={preview} alt="" /></AspectRatio>'
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Carousel</div>
            <Carousel slides={SLIDES} />
            <CodeBlock
              lang="tsx"
              code={
                '<Carousel slides={[{ title: "One source of truth", body: "Tokens first." }]} />'
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Chart</div>
            <BarChart data={WEEK} tone="primary" height={124} />
            <div
              className="row"
              style={{
                gap: 10,
                fontSize: 11,
                color: "var(--tertiary-foreground)",
              }}
            >
              <span className="row" style={{ gap: 4, alignItems: "center" }}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 2,
                    background: "var(--primary)",
                  }}
                />
                Deploys
              </span>
              <span>42 this week</span>
            </div>
            <CodeBlock
              lang="tsx"
              code={
                '<BarChart data={[{ label: "Mon", value: 12 }, { label: "Tue", value: 18 }]} />'
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Resizable</div>
            <Resizable
              left={
                <div style={{ display: "grid", gap: 3 }}>
                  {FILES.slice(0, 5).map((file) => (
                    <span
                      key={file.name}
                      className="row"
                      style={{
                        gap: 6,
                        fontSize: 11.5,
                        color: "var(--secondary-foreground)",
                      }}
                    >
                      <i className="ico" data-i="file"></i>
                      {file.name}
                    </span>
                  ))}
                </div>
              }
              right={
                <div style={{ display: "grid", gap: 4 }}>
                  <span className="tile-title">brief.md</span>
                  <span
                    style={{
                      fontSize: 11.5,
                      color: "var(--secondary-foreground)",
                      lineHeight: 1.5,
                    }}
                  >
                    Drag the handle, or focus it and use the arrow keys. The
                    split is a single custom property.
                  </span>
                </div>
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Scroll area</div>
            <ScrollArea height={132}>
              {FILES.map((file) => (
                <div
                  key={file.name}
                  className="row"
                  style={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px 10px",
                    fontSize: 11.5,
                  }}
                >
                  <span
                    className="row"
                    style={{ gap: 6, alignItems: "center" }}
                  >
                    <i className="ico" data-i="file"></i>
                    {file.name}
                  </span>
                  <span
                    style={{
                      color: "var(--tertiary-foreground)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {file.meta}
                  </span>
                </div>
              ))}
            </ScrollArea>
          </div>

          <div className="tile">
            <div className="tile-title">Sidebar</div>
            <div className="row" style={{ justifyContent: "center" }}>
              <MiniSidebar />
            </div>
            <Separator />
            <CodeBlock lang="tsx" code={"<MiniSidebar />"} />
          </div>
        </div>
      </section>
    </>
  );
}
