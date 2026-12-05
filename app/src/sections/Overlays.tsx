// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Overlays() {
  return (
    <>
      <section className="section" id="overlays">
        <div className="section-head">
          <div>
            <h2>Layers</h2>
          </div>
          <span className="section-anchor">08</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="maximize"></i>Modal &amp; sheet
            </div>
            <div className="row">
              <button
                className="btn"
                data-variant="primary"
                data-dialog-open="invite-dialog"
              >
                <i className="ico" data-i="user-plus"></i>Invite member
              </button>
              <button
                className="btn"
                data-variant="outline"
                data-sheet-open="filters-sheet"
              >
                <i className="ico" data-i="sliders-horizontal"></i>Filters
              </button>
              <button
                className="btn"
                data-variant="danger-soft"
                data-dialog-open="delete-dialog"
              >
                <i className="ico" data-i="trash-2"></i>Delete
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="list"></i>Menu
            </div>
            <button
              className="btn"
              data-variant="outline"
              data-menu="user-menu"
              aria-haspopup="menu"
              aria-expanded="false"
            >
              {" "}
              Account <i className="ico" data-i="chevron-down"></i>
            </button>
            <div className="row">
              <button
                className="btn btn--sm"
                data-variant="ghost"
                data-popover="pop-props"
                aria-haspopup="dialog"
                aria-expanded="false"
              >
                <i className="ico" data-i="sliders-horizontal"></i>Popover{" "}
              </button>
              <button
                className="btn btn--sm"
                data-variant="ghost"
                data-command-open
              >
                <i className="ico" data-i="command"></i>Command
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="info"></i>Tooltips
            </div>
            <div className="row">
              <button
                className="btn btn--icon btn--sm"
                data-variant="outline"
                data-tooltip="Duplicate"
                aria-label="Duplicate"
              >
                <i className="ico" data-i="copy"></i>
              </button>
              <button
                className="btn btn--icon btn--sm"
                data-variant="outline"
                data-tooltip="Archive"
                aria-label="Archive"
              >
                <i className="ico" data-i="inbox"></i>
              </button>
              <button
                className="btn btn--icon btn--sm"
                data-variant="outline"
                data-tooltip="Delete permanently"
                data-tooltip-side="bottom"
                aria-label="Delete"
              >
                <i className="ico" data-i="trash-2"></i>
              </button>
              <span data-tooltip="Shortcut" data-tooltip-side="top">
                <span className="kbd">
                  <span className="kbd-key">?</span>
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="tiles" style={{ marginTop: "16px" }}>
          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="bell"></i>Toasts
            </div>
            <div className="row">
              <button
                className="btn btn--sm"
                data-variant="outline"
                data-toast="success"
              >
                <i className="ico" data-i="circle-check"></i>Success
              </button>
              <button
                className="btn btn--sm"
                data-variant="outline"
                data-toast="error"
              >
                <i className="ico" data-i="circle-alert"></i>Error
              </button>
              <button
                className="btn btn--sm"
                data-variant="outline"
                data-toast="undo"
              >
                <i className="ico" data-i="undo-2"></i>With action
              </button>
              <button
                className="btn btn--sm"
                data-variant="outline"
                data-toast="loading"
              >
                <i className="ico" data-i="loader"></i>Promise
              </button>
            </div>
            <div className="row">
              <button
                className="btn btn--sm"
                data-variant="ghost"
                data-toast="stack"
              >
                Stack three
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="command"></i>Command palette
            </div>
            <div className="input">
              <i className="ico" data-i="search"></i>
              <input
                placeholder="Jump to a component…"
                data-command-open
                readOnly
              />
              <span className="kbd">
                <i className="ico" data-i="command"></i>
                <span className="kbd-key">K</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
