import { useState } from "react";
import { Avatar } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/field";
import { Playground } from "../components/ui/playground";
import { Toggle, ToggleGroup } from "../components/ui/extras";
import CodeBlock from "../components/CodeBlock";

const PROPS = [
  ["Button", "shape", "default · pill"],
  ["Badge", "size", "sm · md · lg"],
  ["Avatar", "status, shape", "online · away · offline, square"],
  ["Card", "interactive, tone, pad", "accent surface, sm/lg padding"],
  ["Field", "required", "asterisk on the label"],
  ["Input", "size, prefix", "sm/md/lg, text or icon addon"],
  ["Alert", "tone, onDismiss", "info, success, warning, danger"],
  ["Spinner", "size", "sm · md · lg"],
  ["Separator", "orientation, label", "horizontal · vertical, centred label"],
];

export default function Customize() {
  const [pad, setPad] = useState("md");
  const [tone, setTone] = useState("plain");
  const [interactive, setInteractive] = useState(true);
  return (
    <>
      <section className="section" id="customize">
        <div className="section-head">
          <div>
            <h2>Customize</h2>
          </div>
          <span className="section-anchor">13</span>
        </div>

        <div className="tiles">
          <div className="tile" style={{ gridColumn: "1 / -1" }}>
            <div className="tile-title">Playground</div>
            <p className="tile-note">
              Pick a component, turn the knobs, copy the result. The snippet
              below is generated from the same state as the preview.
            </p>
            <Playground />
          </div>

          <div className="tile">
            <div className="tile-title">Card</div>
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <ToggleGroup
                label="Padding"
                options={[
                  { value: "sm", label: "sm" },
                  { value: "md", label: "md" },
                  { value: "lg", label: "lg" },
                ]}
                value={pad}
                onChange={setPad}
              />
              <ToggleGroup
                label="Tone"
                options={[
                  { value: "plain", label: "plain" },
                  { value: "accent", label: "accent" },
                ]}
                value={tone}
                onChange={setTone}
              />
              <Toggle
                pressed={interactive}
                onChange={setInteractive}
                icon="pointer"
              >
                Interactive
              </Toggle>
            </div>
            <Card
              title="Deploy log"
              icon="rocket"
              note="3 minutes ago"
              pad={pad as "md"}
              tone={tone === "accent" ? "accent" : "plain"}
              interactive={interactive}
            >
              <div
                className="row"
                style={{
                  gap: 6,
                  alignItems: "center",
                  fontSize: 12,
                  color: "var(--secondary-foreground)",
                }}
              >
                <i className="ico" data-i="circle-check"></i>
                All three regions finished without a retry.
              </div>
            </Card>
            <CodeBlock
              lang="tsx"
              code={[
                "<Card",
                '  title="Deploy log"',
                '  pad="' + pad + '"',
                '  tone="' + tone + '"',
                "  interactive={" + interactive + "}",
                ">",
                "  All three regions finished without a retry.",
                "</Card>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Sizes &amp; statuses</div>
            <div
              className="row"
              style={{ gap: 6, flexWrap: "wrap", alignItems: "center" }}
            >
              <Badge size="sm" tone="primary">
                sm
              </Badge>
              <Badge tone="primary">md</Badge>
              <Badge size="lg" tone="primary" icon="check">
                lg
              </Badge>
            </div>
            <div
              className="row"
              style={{ gap: 10, flexWrap: "wrap", alignItems: "center" }}
            >
              <Avatar initials="MK" tone={4} status="online" />
              <Avatar initials="PR" tone={2} status="away" size="lg" />
              <Avatar initials="JD" tone={1} status="offline" size="lg" />
              <Avatar initials="AL" tone={3} shape="square" size="lg" />
            </div>
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <Button shape="pill" icon="plus">
                Pill button
              </Button>
              <Button shape="pill" variant="outline" iconRight="arrow-right">
                Next
              </Button>
            </div>
            <div
              className="row"
              style={{ gap: 6, flexWrap: "wrap", alignItems: "center" }}
            >
              <Input
                size="sm"
                placeholder="Small input"
                aria-label="Small input"
              />
              <Input
                size="lg"
                icon="search"
                placeholder="Large input"
                aria-label="Large input"
              />
            </div>
            <CodeBlock
              lang="tsx"
              code={[
                '<Avatar initials="MK" status="online" />',
                '<Badge size="lg" tone="primary">lg</Badge>',
                '<Button shape="pill">Pill button</Button>',
                '<Input size="sm" placeholder="Small input" />',
              ].join("\n")}
            />
          </div>

          <div className="tile" style={{ gridColumn: "1 / -1" }}>
            <div className="tile-title">New props</div>
            <p className="tile-note">
              Additions are opt-in: leave a prop out and the primitive renders
              exactly as it did before.
            </p>
            <div className="prop-table">
              {PROPS.map(([component, prop, values]) => (
                <div className="prop-row" key={component + prop}>
                  <code>{component}</code>
                  <code className="prop-name">{prop}</code>
                  <span>{values}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
