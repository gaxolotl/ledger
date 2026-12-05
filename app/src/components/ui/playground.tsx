import { useState, type ReactNode } from "react";
import { Badge, type BadgeTone } from "./badge";
import { Button } from "./button";
import { Card } from "./card";
import { Input } from "./field";
import { Kbd } from "./kbd";
import { Toggle, ToggleGroup } from "./extras";
import CodeBlock from "../CodeBlock";

function Knob({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="knob">
      <span>{label}</span>
      {children}
    </div>
  );
}

const TARGETS = [
  { value: "button", label: "Button" },
  { value: "badge", label: "Badge" },
  { value: "card", label: "Card" },
  { value: "input", label: "Input" },
];

/** The knobs write a real snippet: what you see is what the code block says. */
export function Playground() {
  const [target, setTarget] = useState("button");

  const [variant, setVariant] = useState("primary");
  const [size, setSize] = useState("md");
  const [icon, setIcon] = useState("plus");
  const [loading, setLoading] = useState(false);
  const [block, setBlock] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const [tone, setTone] = useState<BadgeTone>("primary");
  const [dot, setDot] = useState(true);
  const [badgeIcon, setBadgeIcon] = useState("check");

  const [sunken, setSunken] = useState(false);
  const [flush, setFlush] = useState(false);

  const [invalid, setInvalid] = useState(false);
  const [inputIcon, setInputIcon] = useState("search");
  const [suffix, setSuffix] = useState(false);

  const attr = (name: string, value: string | boolean | undefined) => {
    if (value === undefined || value === "" || value === false) return "";
    return value === true ? " " + name : " " + name + '="' + value + '"';
  };

  let demo: ReactNode = null;
  let code = "";

  if (target === "button") {
    demo = (
      <Button
        variant={variant as "primary"}
        size={size as "md"}
        icon={icon || undefined}
        loading={loading}
        block={block}
        disabled={disabled}
      >
        Create project
      </Button>
    );
    code =
      "<Button" +
      attr("variant", variant) +
      attr("size", size) +
      attr("icon", icon) +
      attr("loading", loading) +
      attr("block", block) +
      attr("disabled", disabled) +
      ">\n  Create project\n</Button>";
  } else if (target === "badge") {
    demo = <Badge tone={tone} dot={dot} icon={badgeIcon || undefined}>Ready to ship</Badge>;
    code =
      "<Badge" + attr("tone", tone) + attr("dot", dot) + attr("icon", badgeIcon) + ">" +
      "Ready to ship" +
      "</Badge>";
  } else if (target === "card") {
    demo = (
      <Card
        title="Deploy log"
        icon="rocket"
        note="3 minutes ago"
        sunken={sunken}
        flush={flush}
        action={<Button variant="ghost" size="sm" iconRight="arrow-right">Open</Button>}
      >
        <p style={{ fontSize: 12, color: "var(--secondary-foreground)" }}>
          All three regions finished without a retry.
        </p>
      </Card>
    );
    code =
      '<Card title="Deploy log" icon="rocket" note="3 minutes ago"' +
      attr("sunken", sunken) +
      attr("flush", flush) +
      ">\n  All three regions finished without a retry.\n</Card>";
  } else {
    demo = (
      <Input
        icon={inputIcon || undefined}
        invalid={invalid}
        placeholder="Search projects"
        suffix={suffix ? <Kbd icon="command">K</Kbd> : undefined}
      />
    );
    code =
      '<Input placeholder="Search projects"' +
      attr("icon", inputIcon) +
      attr("invalid", invalid) +
      (suffix ? ' suffix={<Kbd icon="command">K</Kbd>}' : "") +
      " />";
  }

  return (
    <div className="playground">
      <div className="playground-controls">
        <Knob label="Component">
          <ToggleGroup options={TARGETS} value={target} onChange={setTarget} label="Component to customise" />
        </Knob>

        {target === "button" ? (
          <>
            <Knob label="Variant">
              <ToggleGroup
                options={["primary", "secondary", "outline", "ghost", "danger"].map((v) => ({ value: v, label: v }))}
                value={variant}
                onChange={setVariant}
                label="Variant"
              />
            </Knob>
            <Knob label="Size">
              <ToggleGroup
                options={["sm", "md", "lg"].map((v) => ({ value: v, label: v }))}
                value={size}
                onChange={setSize}
                label="Size"
              />
            </Knob>
            <Knob label="Icon">
              <ToggleGroup
                options={[{ value: "none", label: "none" }, { value: "plus", label: "plus" }, { value: "check", label: "check" }]}
                value={icon || "none"}
                onChange={(v) => setIcon(v === "none" ? "" : v)}
                label="Icon"
              />
            </Knob>
            <div className="knob-row">
              <Toggle pressed={loading} onChange={setLoading} icon="loader">Loading</Toggle>
              <Toggle pressed={block} onChange={setBlock} icon="stretch-horizontal">Block</Toggle>
              <Toggle pressed={disabled} onChange={setDisabled} icon="ban">Disabled</Toggle>
            </div>
          </>
        ) : null}

        {target === "badge" ? (
          <>
            <Knob label="Tone">
              <ToggleGroup
                options={["primary", "success", "warning", "danger", "outline"].map((v) => ({ value: v, label: v }))}
                value={tone}
                onChange={(v) => setTone(v as BadgeTone)}
                label="Tone"
              />
            </Knob>
            <Knob label="Icon">
              <ToggleGroup
                options={[{ value: "none", label: "none" }, { value: "check", label: "check" }, { value: "clock", label: "clock" }]}
                value={badgeIcon || "none"}
                onChange={(v) => setBadgeIcon(v === "none" ? "" : v)}
                label="Badge icon"
              />
            </Knob>
            <div className="knob-row">
              <Toggle pressed={dot} onChange={setDot} icon="circle">Dot</Toggle>
            </div>
          </>
        ) : null}

        {target === "card" ? (
          <div className="knob-row">
            <Toggle pressed={sunken} onChange={setSunken} icon="square-dashed">Sunken</Toggle>
            <Toggle pressed={flush} onChange={setFlush} icon="panel-left">Flush</Toggle>
          </div>
        ) : null}

        {target === "input" ? (
          <>
            <Knob label="Leading icon">
              <ToggleGroup
                options={[{ value: "none", label: "none" }, { value: "search", label: "search" }, { value: "mail", label: "mail" }]}
                value={inputIcon || "none"}
                onChange={(v) => setInputIcon(v === "none" ? "" : v)}
                label="Leading icon"
              />
            </Knob>
            <div className="knob-row">
              <Toggle pressed={invalid} onChange={setInvalid} icon="circle-alert">Invalid</Toggle>
              <Toggle pressed={suffix} onChange={setSuffix} icon="command">Shortcut</Toggle>
            </div>
          </>
        ) : null}
      </div>

      <div className="playground-stage">
        <div className="playground-demo">{demo}</div>
        <CodeBlock code={code} lang="tsx" label="Example" />
      </div>
    </div>
  );
}