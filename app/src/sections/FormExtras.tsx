import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  ButtonGroup,
  InputGroup,
  InputOtp,
  Item,
  Toggle,
  ToggleGroup,
} from "../components/ui/extras";
import { Input } from "../components/ui/field";
import { Kbd } from "../components/ui/kbd";
import CodeBlock from "../components/CodeBlock";

const INBOX = [
  {
    icon: "file-text",
    title: "Q1 planning",
    note: "Mina edited 12 minutes ago",
    meta: "Draft",
    tone: "warning" as const,
  },
  {
    icon: "file-check-2",
    title: "Brand review",
    note: "Approved by Priya",
    meta: "Done",
    tone: "success" as const,
  },
  {
    icon: "folder-open",
    title: "Research notes",
    note: "8 files · 2.4 MB",
    meta: "Shared",
    tone: "primary" as const,
  },
];

export default function FormExtras() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [align, setAlign] = useState("left");
  const [view, setView] = useState("grid");
  const [code, setCode] = useState("");
  return (
    <>
      <section className="section" id="form-extras">
        <div className="section-head">
          <div>
            <h2>Form extras</h2>
          </div>
          <span className="section-anchor">11</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Button group</div>
            <div
              className="row"
              style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}
            >
              <ButtonGroup label="Document actions">
                <Button
                  size="sm"
                  variant="outline"
                  icon="share-2"
                  aria-label="Share"
                />
                <Button
                  size="sm"
                  variant="outline"
                  icon="download"
                  aria-label="Download"
                />
                <Button
                  size="sm"
                  variant="outline"
                  icon="printer"
                  aria-label="Print"
                />
              </ButtonGroup>
              <ButtonGroup label="Publish">
                <Button size="sm" variant="primary" icon="send">
                  Publish
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  icon="chevron-down"
                  aria-label="Publishing options"
                />
              </ButtonGroup>
            </div>
            <p className="tile-note">
              Shared edges and one radius per end. The seam is a border, not a
              gap.
            </p>
            <CodeBlock
              lang="tsx"
              code={[
                "<ButtonGroup>",
                '  <Button icon="send" variant="primary">Publish</Button>',
                '  <Button icon="chevron-down" aria-label="More" />',
                "</ButtonGroup>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Toggle group</div>
            <div
              className="row"
              style={{ gap: 8, flexWrap: "wrap", alignItems: "center" }}
            >
              <ToggleGroup
                label="View"
                icon
                options={[
                  { value: "grid", icon: "layout-grid", label: "Grid" },
                  { value: "list", icon: "list", label: "List" },
                  { value: "table", icon: "table", label: "Table" },
                ]}
                value={view}
                onChange={setView}
              />
              <ToggleGroup
                label="Alignment"
                options={[
                  { value: "left", icon: "align-left", label: "Left" },
                  { value: "center", icon: "align-center", label: "Center" },
                  { value: "right", icon: "align-right", label: "Right" },
                ]}
                value={align}
                onChange={setAlign}
              />
            </div>
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <Toggle pressed={bold} onChange={setBold} icon="bold">
                Bold
              </Toggle>
              <Toggle pressed={italic} onChange={setItalic} icon="italic">
                Italic
              </Toggle>
              <Toggle
                pressed={underline}
                onChange={setUnderline}
                icon="underline"
              >
                Underline
              </Toggle>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Input group</div>
            <div style={{ display: "grid", gap: 8 }}>
              <InputGroup
                prefix={<i className="ico" data-i="search"></i>}
                suffix={<Kbd icon="command">K</Kbd>}
              >
                <input
                  placeholder="Search projects, people, files"
                  aria-label="Search"
                />
              </InputGroup>
              <InputGroup
                prefix="https://"
                suffix={<Badge tone="outline">Get</Badge>}
              >
                <input
                  defaultValue="ledger.studio/atlas"
                  aria-label="Site address"
                />
              </InputGroup>
              <InputGroup
                prefix={<i className="ico" data-i="mail"></i>}
                suffix={
                  <Button size="sm" variant="primary">
                    Invite
                  </Button>
                }
              >
                <input
                  placeholder="name@studio.com"
                  aria-label="Email address"
                />
              </InputGroup>
            </div>
            <CodeBlock
              lang="tsx"
              code={[
                '<InputGroup prefix={<Icon name="search" />} suffix={<Kbd icon="command">K</Kbd>}>',
                '  <input placeholder="Search projects" />',
                "</InputGroup>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Input OTP</div>
            <InputOtp onComplete={setCode} />
            <div
              className="row"
              style={{ gap: 6, alignItems: "center", minHeight: 22 }}
            >
              {code ? (
                <Badge tone="success" icon="check">
                  Code{" "}
                  <span style={{ fontFamily: "var(--font-mono)" }}>{code}</span>
                </Badge>
              ) : (
                <span className="tile-note">
                  Type the six digits from the email.
                </span>
              )}
            </div>
            <CodeBlock
              lang="tsx"
              code={
                "<InputOtp length={6} onComplete={(code) => verify(code)} />"
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Item</div>
            <div style={{ display: "grid", gap: 1 }}>
              {INBOX.map((row, index) => (
                <Item
                  key={row.title}
                  icon={row.icon}
                  title={row.title}
                  description={row.note}
                  active={index === 0}
                  meta={
                    <Badge tone={row.tone} size="sm">
                      {row.meta}
                    </Badge>
                  }
                  actions={
                    <button
                      type="button"
                      className="btn btn--icon btn--sm"
                      data-variant="ghost"
                      aria-label={"Open " + row.title}
                    >
                      <i className="ico" data-i="chevron-right"></i>
                    </button>
                  }
                />
              ))}
            </div>
            <CodeBlock
              lang="tsx"
              code={[
                '<Item icon="file-text" title="Q1 planning" description="Mina edited 12 minutes ago"',
                '  meta={<Badge tone="warning">Draft</Badge>} />',
              ].join("\n")}
            />
          </div>
        </div>
      </section>
    </>
  );
}
