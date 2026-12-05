import { useRef, useState } from "react";
import { Avatar } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { HoverCard } from "../components/ui/disclosure";
import { Field, Input } from "../components/ui/field";
import { Icon } from "../components/ui/icon";
import { ContextMenu, Menubar, NavigationMenu } from "../components/ui/menus";
import { Drawer } from "../components/ui/media";
import CodeBlock from "../components/CodeBlock";

const LINKS = [
  { icon: "layers", title: "Components", note: "48 primitives" },
  { icon: "palette", title: "Theming", note: "One attribute" },
  { icon: "sparkles", title: "Icons", note: "2,181 glyphs" },
  { icon: "file-text", title: "Docs", note: "Rules and recipes" },
];

function LinksPanel() {
  return (
    <div className="nav-menu-grid">
      {LINKS.map((link) => (
        <button type="button" className="nav-menu-link" key={link.title}>
          <Icon name={link.icon} />
          <span className="nav-menu-copy">
            <strong>{link.title}</strong>
            <span>{link.note}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Menus() {
  const [drawer, setDrawer] = useState<null | "bottom" | "right">(null);
  /* The side has to outlive the close, or the sheet jumps to the other edge mid-exit. */
  const lastSide = useRef<"bottom" | "right">("bottom");
  const openDrawer = (side: "bottom" | "right") => {
    lastSide.current = side;
    setDrawer(side);
  };
  const [invited, setInvited] = useState(false);
  return (
    <>
      <section className="section" id="menus">
        <div className="section-head">
          <div>
            <h2>Menus &amp; surfaces</h2>
          </div>
          <span className="section-anchor">10</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Menubar</div>
            <Menubar
              menus={[
                {
                  label: "File",
                  items: [
                    {
                      label: "New document",
                      icon: "file-plus",
                      shortcut: "Ctrl N",
                    },
                    { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" },
                    { separator: true },
                    { label: "Archive", icon: "archive" },
                    { label: "Move to trash", icon: "trash-2", danger: true },
                  ],
                },
                {
                  label: "Edit",
                  items: [
                    { label: "Undo", icon: "undo-2", shortcut: "Ctrl Z" },
                    {
                      label: "Redo",
                      icon: "redo-2",
                      shortcut: "Ctrl Shift Z",
                      disabled: true,
                    },
                    { separator: true },
                    { label: "Find", icon: "search", shortcut: "Ctrl F" },
                  ],
                },
                {
                  label: "View",
                  items: [
                    { label: "Zoom in", icon: "zoom-in" },
                    { label: "Zoom out", icon: "zoom-out" },
                    { separator: true },
                    { label: "Full screen", icon: "maximize" },
                  ],
                },
              ]}
            />
            <CodeBlock
              lang="tsx"
              code={[
                "<Menubar",
                '  menus={[{ label: "File", items: [',
                '    { label: "New document", icon: "file-plus" },',
                "    { separator: true },",
                '    { label: "Move to trash", danger: true },',
                "  ]}]}",
                "/>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Context menu</div>
            <ContextMenu
              items={[
                { label: "Open", icon: "arrow-up-right", shortcut: "Enter" },
                { label: "Rename", icon: "pencil", shortcut: "F2" },
                { separator: true },
                { label: "Delete", icon: "trash-2", danger: true },
              ]}
            >
              <span className="ctx-hint">
                <Icon name="mouse-pointer-click" />
                Right-click anywhere in this box
              </span>
            </ContextMenu>
          </div>

          <div className="tile">
            <div className="tile-title">Navigation menu</div>
            <NavigationMenu
              items={[
                { label: "Library", panel: <LinksPanel /> },
                { label: "Resources", panel: <LinksPanel /> },
              ]}
            />
            <CodeBlock
              lang="tsx"
              code={[
                "<NavigationMenu",
                '  items={[{ label: "Library", panel: <LinksPanel /> }]}',
                "/>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Hover card</div>
            <HoverCard
              trigger={
                <Button variant="outline" icon="user-round">
                  Preview @mina
                </Button>
              }
            >
              <span className="row" style={{ gap: 9, alignItems: "center" }}>
                <Avatar initials="MK" tone={4} size="lg" status="online" />
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 1 }}
                >
                  <strong style={{ fontSize: 12.5 }}>Mina Kato</strong>
                  <span
                    style={{
                      fontSize: 11,
                      color: "var(--tertiary-foreground)",
                    }}
                  >
                    @mina · Design
                  </span>
                </span>
              </span>
              <span style={{ fontSize: 11.5 }}>
                Writes the docs, breaks the grid on purpose, keeps the tokens
                honest.
              </span>
              <span
                className="row"
                style={{
                  gap: 10,
                  fontSize: 11,
                  color: "var(--tertiary-foreground)",
                }}
              >
                <span>
                  <strong style={{ color: "var(--foreground)" }}>212</strong>{" "}
                  following
                </span>
                <span>
                  <strong style={{ color: "var(--foreground)" }}>1.4k</strong>{" "}
                  followers
                </span>
              </span>
              <Button size="sm" variant="primary" icon="user-plus" block>
                Follow
              </Button>
            </HoverCard>
          </div>

          <div className="tile">
            <div className="tile-title">Drawer</div>
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <Button icon="panel-bottom" onClick={() => openDrawer("bottom")}>
                From the bottom
              </Button>
              <Button
                variant="outline"
                icon="panel-right"
                onClick={() => openDrawer("right")}
              >
                From the right
              </Button>
            </div>
            <CodeBlock
              lang="tsx"
              code={[
                '<Drawer open={open} onClose={close} title="Invite teammates" side="bottom">',
                '  <Field label="Email"><Input placeholder="name@studio.com" /></Field>',
                "</Drawer>",
              ].join("\n")}
            />
          </div>
        </div>
      </section>

      <Drawer
        open={drawer !== null}
        onClose={() => setDrawer(null)}
        side={drawer ?? lastSide.current}
        title="Invite teammates"
        description="They get an email and land in the same workspace."
        footer={
          <div className="row" style={{ gap: 6, justifyContent: "flex-end" }}>
            <Button variant="outline" onClick={() => setDrawer(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              icon="send"
              onClick={() => setInvited(true)}
            >
              Send invite
            </Button>
          </div>
        }
      >
        <div className="stack-sm">
          <Field
            label="Email"
            htmlFor="drawer-email"
            required
            hint="Press Enter to send another."
          >
            <Input
              id="drawer-email"
              icon="mail"
              placeholder="name@studio.com"
            />
          </Field>
          <Field label="Role" htmlFor="drawer-role">
            <Input
              id="drawer-role"
              icon="shield"
              defaultValue="Editor"
              size="sm"
            />
          </Field>
          {invited ? (
            <Badge tone="success" icon="check">
              Invitation sent
            </Badge>
          ) : null}
        </div>
      </Drawer>
    </>
  );
}
