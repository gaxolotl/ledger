import { useState } from "react";
import { DOCS, GALLERY, ICON_TOTAL, SECTION_COUNT, TAGLINE } from "../lib/site";
import { ledgerToast } from "../lib/ledger";
import {
  Avatar,
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Field,
  Icon,
  Input,
  Kbd,
  Section,
  SwitchRow,
} from "../components/ui";

const STATS = [
  {
    value: String(SECTION_COUNT),
    label: "component groups",
    note: "grouped by what you build",
  },
  { value: ICON_TOTAL, label: "Lucide icons", note: "searchable, copy on click" },
  { value: "2", label: "themes", note: "one attribute on <html>" },
  {
    value: "1",
    label: "UI dependency",
    note: "lucide-react",
  },
];

const PRINCIPLES = [
  {
    icon: "sliders-horizontal",
    title: "Tokens",
    body: "Eleven variables hold the palette. Components read them by name, so a reskin edits one block and no component.",
  },
  {
    icon: "braces",
    title: "Attributes",
    body: "State lives in data-state, data-variant and aria-checked. Replace the stylesheet and the behaviour still works. Replace the behaviour and the states still render.",
  },
  {
    icon: "layers",
    title: "Portals",
    body: "Menus, dialogs, sheets and date pickers mount into #layer-root. Positions come from measured rects, so no scroll container can clip them.",
  },
  {
    icon: "mouse-pointer",
    title: "Hand-drawn controls",
    body: "Checkboxes, radios, switches, sliders, calendars, selects and scrollbars are all drawn here. No native widget reaches the page.",
  },
  {
    icon: "zap",
    title: "Press without drift",
    body: "A press shrinks the painted frame by 1.5% and lays a 9% wash over it. The glyph and the label keep their size and centre. Durations are tokens, and reduced motion switches it off.",
  },
  {
    icon: "bot",
    title: "Agent notes",
    body: "SKILL.md ships with the build. It has the contracts, the traps and a regression table to check a change against.",
  },
];

const ROLES = [
  { id: "viewer", label: "Viewer", hint: "Can read everything and comment." },
  {
    id: "editor",
    label: "Editor",
    hint: "Can create, edit and delete content.",
  },
  {
    id: "admin",
    label: "Admin",
    hint: "Full control, including billing and members.",
  },
];

type Person = {
  id: number;
  name: string;
  email: string;
  role: string;
  tone: 1 | 2 | 3 | 4 | 5;
  removable: boolean;
};

const STARTING_PEOPLE: Person[] = [
  {
    id: 1,
    name: "Amara Rossi",
    email: "amara@studio.com",
    role: "Owner",
    tone: 1,
    removable: false,
  },
  {
    id: 2,
    name: "Malik Okafor",
    email: "malik@studio.com",
    role: "Editor",
    tone: 2,
    removable: true,
  },
  {
    id: 3,
    name: "Jun Park",
    email: "jun@studio.com",
    role: "Viewer",
    tone: 3,
    removable: true,
  },
];

const SHORTCUTS: { label: string; keys: { icon?: string; text?: string }[] }[] =
  [
    { label: "Command palette", keys: [{ icon: "command" }, { text: "K" }] },
    { label: "Close a layer", keys: [{ text: "Esc" }] },
    { label: "Hold to confirm", keys: [{ text: "Space" }] },
  ];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function nameFromEmail(email: string) {
  return email
    .split("@")[0]
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function Home() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [role, setRole] = useState("editor");
  const [welcome, setWelcome] = useState(true);
  const [people, setPeople] = useState<Person[]>(STARTING_PEOPLE);

  const valid = EMAIL.test(email.trim());
  const roleHint = (ROLES.find((r) => r.id === role) || ROLES[0]).hint;

  function invite() {
    const address = email.trim().toLowerCase();
    if (!EMAIL.test(address)) {
      setTouched(true);
      ledgerToast({
        title: "That address is incomplete",
        description: "Use name@studio.com.",
        tone: "error",
      });
      return;
    }
    if (people.some((p) => p.email === address)) {
      ledgerToast({
        title: "Already on the team",
        description: address + " has an invite waiting.",
        tone: "warning",
      });
      return;
    }
    const person: Person = {
      id: Date.now(),
      name: nameFromEmail(address) || "New teammate",
      email: address,
      role: (ROLES.find((r) => r.id === role) || ROLES[0]).label,
      tone: ((people.length % 5) + 1) as Person["tone"],
      removable: true,
    };
    setPeople((list) => [...list, person]);
    setEmail("");
    setTouched(false);
    ledgerToast({
      title: "Invite sent to " + person.name,
      description: welcome
        ? "With a welcome email and the workspace link."
        : "Without the welcome email.",
      tone: "success",
    });
  }

  return (
    <>
      <header className="home-hero">
        <div className="home-eyebrow">
          <Badge tone="primary" dot>
            Version 2.0
          </Badge>
          <span className="tile-note">React 18 · TypeScript</span>
        </div>
        <h1 className="home-title">Ledger UI</h1>
        <p className="home-lede">{TAGLINE}</p>
        <div className="home-actions">
          <ButtonLink variant="primary" icon="layers" to="/components">
            Browse components
          </ButtonLink>
          <ButtonLink
            variant="outline"
            icon="rocket"
            to="/docs/getting-started"
          >
            Get started
          </ButtonLink>
          <Button variant="ghost" icon="command" data-command-open>
            Command palette
          </Button>
        </div>
      </header>

      <div className="home-stats">
        {STATS.map((stat) => (
          <div className="home-stat" key={stat.label}>
            <div className="home-stat-value">{stat.value}</div>
            <div className="home-stat-label">{stat.label}</div>
            <div className="home-stat-note">{stat.note}</div>
          </div>
        ))}
      </div>

      <Section
        id="sample"
        title="A live sample"
        description="Real components on a real page. Nothing here is a screenshot."
      >
        <div className="tiles-2">
          <Card
            title="Invite a teammate"
            icon="user-plus"
            action={
              <Badge tone="primary" dot>
                Live
              </Badge>
            }
          >
            <form
              className="stack"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                invite();
              }}
            >
              <Field
                label="Work email"
                htmlFor="home-invite-email"
                hint={
                  touched && !valid
                    ? "Enter a full address, like name@studio.com."
                    : "One invite, no reminder emails."
                }
                hintTone={touched && !valid ? "danger" : undefined}
              >
                <Input
                  id="home-invite-email"
                  icon="mail"
                  type="email"
                  autoComplete="email"
                  placeholder="teammate@studio.com"
                  value={email}
                  invalid={touched && !valid}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched(true)}
                />
              </Field>

              <div className="field">
                <span id="home-role-label">Role</span>
                <div
                  className="row"
                  role="radiogroup"
                  aria-labelledby="home-role-label"
                >
                  {ROLES.map((r) => (
                    <Button
                      key={r.id}
                      size="sm"
                      variant={role === r.id ? "primary" : "outline"}
                      role="radio"
                      aria-checked={role === r.id}
                      onClick={() => setRole(r.id)}
                    >
                      {r.label}
                    </Button>
                  ))}
                </div>
                <span className="field-hint">{roleHint}</span>
              </div>

              <SwitchRow
                title="Send a welcome email"
                description="A short note from you, plus the workspace link."
                label="Send a welcome email"
                defaultChecked
                onClick={(e) =>
                  setWelcome(
                    e.currentTarget.getAttribute("aria-checked") === "true",
                  )
                }
              />

              <div className="spread">
                <span className="field-hint">
                  {people.length} of 8 seats used
                </span>
                <Button type="submit" variant="primary" icon="send">
                  Send invite
                </Button>
              </div>
            </form>

            <div className="stack" style={{ marginTop: 18 }}>
              <div className="spread">
                <span className="tile-title">Team</span>
                <Badge tone="outline">{people.length} members</Badge>
              </div>
              {people.length === 0 ? (
                <EmptyState icon="users" title="Nobody here yet">
                  Invite the first teammate above.
                </EmptyState>
              ) : (
                <div>
                  {people.map((person) => (
                    <div className="person-row" key={person.id}>
                      <Avatar
                        initials={person.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)}
                        tone={person.tone}
                      />
                      <span className="person-ident">
                        <span className="person-name">{person.name}</span>
                        <span className="person-mail">{person.email}</span>
                      </span>
                      <Badge
                        tone={person.role === "Owner" ? "primary" : undefined}
                      >
                        {person.role}
                      </Badge>
                      {person.removable ? (
                        <Button
                          size="icon"
                          variant="ghost"
                          icon="x"
                          className="btn--sm"
                          aria-label={"Remove " + person.name}
                          data-tooltip={"Remove " + person.name}
                          onClick={() => {
                            setPeople((list) =>
                              list.filter((p) => p.id !== person.id),
                            );
                            ledgerToast({
                              title: person.name + " removed",
                              description: "Their seat is free again.",
                              tone: "success",
                            });
                          }}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <div className="stack">
            <Card title="Destructive actions" icon="triangle-alert">
              <div className="hold-demo">
                <button
                  className="btn btn--hold"
                  type="button"
                  data-variant="danger-soft"
                  data-hold="900"
                  aria-describedby="home-hold-hint"
                >
                  <span className="hold-fill" aria-hidden="true" />
                  <span className="hold-slot" aria-hidden="true">
                    <span className="ico">
                      <Icon name="trash-2" />
                    </span>
                    <span className="ico">
                      <Icon name="check" />
                    </span>
                  </span>
                  <span className="hold-labels">
                    <span>Delete workspace</span>
                    <span>Deleted</span>
                  </span>
                </button>
                <span
                  className="tile-note"
                  id="home-hold-hint"
                  data-hold-note
                  aria-live="polite"
                >
                  Hold for 0.9s
                </span>
              </div>
            </Card>

            <Card title="Surfaces" icon="layers">
              <div className="stack">
                <div className="row">
                  <Badge tone="primary" dot>
                    In review
                  </Badge>
                  <Badge tone="success" icon="circle-check">
                    Passing
                  </Badge>
                  <Badge tone="warning" icon="clock">
                    Queued
                  </Badge>
                  <Badge tone="danger" icon="triangle-alert">
                    Blocked
                  </Badge>
                </div>
                <div className="row">
                  <Avatar initials="AR" tone={1} />
                  <Avatar initials="MO" tone={2} />
                  <Avatar initials="JP" tone={3} />
                  <Avatar initials="LK" tone={4} />
                </div>
                <div className="row">
                  <Button size="sm" variant="primary" icon="check">
                    Approve
                  </Button>
                  <Button size="sm" variant="outline">
                    Request changes
                  </Button>
                </div>
              </div>
            </Card>

            <Card title="Keyboard" icon="keyboard">
              <div className="stack">
                {SHORTCUTS.map((row) => (
                  <div className="spread" key={row.label}>
                    <span className="field-hint">{row.label}</span>
                    <span className="row" style={{ gap: 4 }}>
                      {row.keys.map((key, i) => (
                        <Kbd key={i} icon={key.icon}>
                          {key.text}
                        </Kbd>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        id="principles"
        title="What's inside"
        description="Six rules the rest of the library follows."
      >
        <div className="feature-grid">
          {PRINCIPLES.map((item) => (
            <article className="feature" key={item.title}>
              <span className="feature-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="components"
        title="Components"
        description="Every group sits on the components page, in build order."
      >
        <div className="link-grid">
          {GALLERY.map((section) => (
            <a
              className="link-card"
              href={"#/components#" + section.id}
              key={section.id}
            >
              <span className="link-card-icon">
                <Icon name={section.icon} />
              </span>
              <span className="link-card-body">
                <span className="link-card-title">{section.label}</span>
                <span className="link-card-note">{section.note}</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section
        id="docs"
        title="Documentation"
        description="How the tokens work, how far a re-theme reaches, and what assistive tech gets."
      >
        <div className="link-grid link-grid--wide">
          {DOCS.map((doc) => (
            <a
              className="link-card link-card--doc"
              href={"#/docs/" + doc.slug}
              key={doc.slug}
            >
              <span className="link-card-icon">
                <Icon name={doc.icon} />
              </span>
              <span className="link-card-body">
                <span className="link-card-title">{doc.label}</span>
                <span className="link-card-note">{doc.lede}</span>
              </span>
              <Icon name="arrow-right" className="link-card-arrow" />
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
