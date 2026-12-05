// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Patterns() {
  return (
    <>
      <section className="section" id="patterns">
        <div className="section-head">
          <div>
            <h2>Patterns</h2>
          </div>
          <span className="section-anchor">14</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="users"></i>Invite flow
            </div>
            <p className="tile-note">
              Opening the role select must not stretch the dialog. It portals to
              the layer root, flips upward near the footer, and keeps the modal
              height fixed.
            </p>
            <button
              className="btn"
              data-variant="outline"
              data-dialog-open="invite-dialog"
              style={{ alignSelf: "flex-start" }}
            >
              <i className="ico" data-i="user-plus"></i>Open invite dialog
            </button>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="settings"></i>Settings rows
            </div>
            <div className="switch-row">
              <span className="switch-row-text">
                Public changelog<small>Anyone with the link can read it.</small>
              </span>
              <button
                className="switch"
                role="switch"
                aria-checked="true"
                aria-label="Public changelog"
              ></button>
            </div>
            <div className="switch-row">
              <span className="switch-row-text">
                Require review<small>Publishing needs one approval.</small>
              </span>
              <button
                className="switch"
                role="switch"
                aria-checked="false"
                aria-label="Require review"
              ></button>
            </div>
            <div className="switch-row">
              <span className="switch-row-text" style={{ alignSelf: "center" }}>
                Default role
              </span>
              <button
                className="select-trigger"
                data-select="default-role"
                style={{ width: "132px" }}
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <span className="select-value">Viewer</span>
                <i className="ico" data-i="chevron-down"></i>
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="triangle-alert"></i>Destructive confirm
            </div>
            <p className="tile-note">
              The confirm button keeps its label, gains a spinner, and the
              dialog closes only after the action resolves.
            </p>
            <button
              className="btn"
              data-variant="danger-soft"
              data-dialog-open="delete-dialog"
              style={{ alignSelf: "flex-start" }}
            >
              <i className="ico" data-i="trash-2"></i>Delete workspace
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
