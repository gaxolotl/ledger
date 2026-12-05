import { Avatar } from "../components/ui/avatar";

// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Fields() {
  return (
    <>
      <section className="section" id="fields">
        <div className="section-head">
          <div>
            <h2>Fields</h2>
          </div>
          <span className="section-anchor">02</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Text</div>
            <div className="field">
              <label className="label" htmlFor="f-workspace">
                Workspace name
              </label>
              <div className="input">
                <input id="f-workspace" defaultValue="Ledger Studio" />
              </div>
              <span className="field-hint">
                Lowercase, no spaces. Used in the URL.
              </span>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-email">
                Email <span className="req">*</span>
              </label>
              <div className="input" data-invalid="true">
                <i className="ico" data-i="mail"></i>
                <input id="f-email" defaultValue="avery@" aria-invalid="true" />
                <i
                  className="ico"
                  data-i="circle-alert"
                  style={{ color: "var(--danger)" }}
                ></i>
              </div>
              <span className="field-hint" data-tone="danger">
                Enter a complete address, e.g. avery@ledger.studio
              </span>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-slug">
                Domain <span className="opt">optional</span>
              </label>
              <div className="input">
                <span className="input-affix">https://</span>
                <input id="f-slug" placeholder="acme" />
                <span className="input-affix input-affix--trail">
                  .ledger.studio
                </span>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-dis">
                Seat count
              </label>
              <div className="input" data-disabled="true">
                <input id="f-dis" defaultValue="12 seats" disabled />
              </div>
              <span className="field-hint">Locked by your plan.</span>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Textarea &amp; stepper</div>
            <div className="field">
              <label className="label" htmlFor="f-note">
                Release note
              </label>
              <div className="input input--textarea">
                <textarea
                  id="f-note"
                  maxLength={140}
                  placeholder="What changed in this build?"
                >
                  Popovers now portal out of scroll containers.
                </textarea>
              </div>
              <div className="spread">
                <span className="field-hint">Markdown supported.</span>
                <span className="counter" data-counter-for="f-note">
                  0 / 140
                </span>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="f-seats">
                Additional seats
              </label>
              <div className="input" data-stepper>
                <button
                  className="btn btn--icon btn--sm"
                  data-variant="ghost"
                  data-step="-1"
                  aria-label="Fewer seats"
                >
                  <i className="ico" data-i="minus"></i>
                </button>
                <input
                  id="f-seats"
                  defaultValue="4"
                  inputMode="numeric"
                  autoComplete="off"
                  aria-label="Additional seats"
                  style={{
                    textAlign: "center",
                    fontVariantNumeric: "tabular-nums",
                  }}
                />
                <button
                  className="btn btn--icon btn--sm"
                  data-variant="ghost"
                  data-step="1"
                  aria-label="More seats"
                >
                  <i className="ico" data-i="plus"></i>
                </button>
              </div>
              <span className="field-hint">$12 per seat, billed monthly.</span>
            </div>
            <div className="field">
              <label className="label">Search</label>
              <div className="input">
                <i className="ico" data-i="search"></i>
                <input placeholder="Search members…" />
                <span className="kbd">
                  <span className="kbd-key">/</span>
                </span>
              </div>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Select &amp; combobox</div>
            <div className="field">
              <span className="label" id="lbl-role">
                Role
              </span>
              <button
                className="select-trigger"
                data-select="role"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <i
                  className="ico"
                  data-i="users"
                  style={{ color: "var(--tertiary-foreground)" }}
                ></i>
                <span className="select-value">Editor</span>
                <i className="ico" data-i="chevron-down"></i>
              </button>
              <span className="field-hint">
                Editors can publish without review.
              </span>
            </div>
            <div className="field">
              <span className="label">Assignee</span>
              <button
                className="select-trigger"
                data-combobox="assignee"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <Avatar initials="MK" size="sm" tone={1} />
                <span className="select-value" data-placeholder="true">
                  Unassigned
                </span>
                <i className="ico" data-i="chevrons-up-down"></i>
              </button>
              <span className="field-hint">
                Type to filter. Empty state stays inside the panel.
              </span>
            </div>
            <div className="field">
              <span className="label">Labels</span>
              <div
                className="input"
                style={{
                  minHeight: "32px",
                  flexWrap: "wrap",
                  gap: "4px",
                  padding: "4px 6px",
                }}
              >
                <span
                  className="chip"
                  style={{ height: "22px", fontSize: "11.5px" }}
                >
                  Design
                  <button className="chip-remove" aria-label="Remove Design">
                    <i className="ico" data-i="x"></i>
                  </button>
                </span>
                <span
                  className="chip"
                  style={{ height: "22px", fontSize: "11.5px" }}
                >
                  Docs
                  <button className="chip-remove" aria-label="Remove Docs">
                    <i className="ico" data-i="x"></i>
                  </button>
                </span>
                <button
                  className="chip-add"
                  data-multiselect="labels"
                  aria-haspopup="listbox"
                  aria-expanded="false"
                  aria-label="Add label"
                >
                  <i className="ico" data-i="plus"></i>
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
