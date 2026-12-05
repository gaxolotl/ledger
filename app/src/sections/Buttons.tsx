// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Buttons() {
  return (
    <>
      <section className="section" id="buttons">
        <div className="section-head">
          <div>
            <h2>Buttons</h2>
          </div>
          <span className="section-anchor">01</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Variants</div>
            <div className="row">
              <button className="btn" data-variant="primary">
                Primary
              </button>
              <button className="btn" data-variant="secondary">
                Secondary
              </button>
              <button className="btn" data-variant="outline">
                Outline
              </button>
              <button className="btn" data-variant="ghost">
                Ghost
              </button>
            </div>
            <div className="row">
              <button className="btn" data-variant="danger">
                Delete
              </button>
              <button className="btn" data-variant="danger-soft">
                <i className="ico" data-i="trash-2"></i>Remove
              </button>
              <button className="btn" data-variant="link">
                Inline link
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Sizes &amp; icon slots</div>
            <div className="row">
              <button className="btn btn--sm" data-variant="primary">
                Small
              </button>
              <button className="btn" data-variant="primary">
                Medium
              </button>
              <button className="btn btn--lg" data-variant="primary">
                Large
              </button>
            </div>
            <div className="row">
              <button className="btn" data-variant="outline">
                <i className="ico" data-i="plus"></i>New project
              </button>
              <button className="btn" data-variant="outline">
                Continue<i className="ico" data-i="arrow-right"></i>
              </button>
              <button className="btn btn--sm" data-variant="outline">
                <i className="ico" data-i="download"></i>Export
              </button>
            </div>
            <div className="row">
              <button
                className="btn btn--icon"
                data-variant="outline"
                aria-label="Settings"
                data-tooltip="Settings"
              >
                <i className="ico" data-i="settings"></i>
              </button>
              <button
                className="btn btn--icon btn--sm"
                data-variant="ghost"
                aria-label="More"
                data-tooltip="More"
              >
                <i className="ico" data-i="ellipsis"></i>
              </button>
              <button
                className="btn btn--icon btn--lg"
                data-variant="primary"
                aria-label="Add"
                data-tooltip="Add"
              >
                <i className="ico" data-i="plus"></i>
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">States</div>
            <div className="row">
              <button
                className="btn"
                data-variant="primary"
                data-state="loading"
                data-label="Saving"
              >
                <i className="ico" data-i="loader"></i>Saving…{" "}
              </button>
              <button className="btn" data-variant="outline" disabled>
                Disabled
              </button>
              <button
                className="btn"
                data-variant="primary"
                aria-disabled="true"
              >
                Unavailable
              </button>
            </div>
            <div className="row" style={{ gap: "0" }}>
              <div className="btn-group">
                <button className="btn" data-variant="outline">
                  Day
                </button>
                <button className="btn" data-variant="outline">
                  Week
                </button>
                <button className="btn" data-variant="outline">
                  Month
                </button>
              </div>
              <button
                className="btn"
                data-variant="outline"
                style={{ marginLeft: "12px" }}
              >
                <span className="kbd">
                  <i className="ico" data-i="command"></i>
                </span>
                <span className="kbd">
                  <i className="ico" data-i="corner-down-left"></i>
                </span>
                Run
              </button>
            </div>
            <button
              className="btn btn--block"
              data-variant="secondary"
              style={{ marginTop: "12px" }}
            >
              <i className="ico" data-i="plus"></i>Full width
            </button>
          </div>
          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="triangle-alert"></i>Destructive · hold
              to confirm
            </div>
            <div className="stack-sm">
              <div className="row">
                <button
                  className="btn btn--hold"
                  type="button"
                  data-variant="danger-soft"
                  data-hold="900"
                  aria-describedby="hold-hint"
                >
                  <span className="hold-fill" aria-hidden="true"></span>
                  <span className="hold-slot" aria-hidden="true">
                    <i className="ico" data-i="trash-2"></i>
                    <i className="ico" data-i="check"></i>
                  </span>
                  <span className="hold-labels">
                    <span>Delete workspace</span>
                    <span>Deleted</span>
                  </span>
                </button>
                <span
                  className="tile-note"
                  id="hold-hint"
                  data-hold-note
                  aria-live="polite"
                >
                  Hold for 0.9s
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
