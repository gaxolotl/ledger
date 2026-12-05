// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Date() {
  return (
    <>
      <section className="section" id="date">
        <div className="section-head">
          <div>
            <h2>Date</h2>
          </div>
          <span className="section-anchor">04</span>
        </div>

        <div className="tiles tiles-2">
          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="calendar"></i>Inline calendar · single
            </div>
            <div
              className="cal"
              data-calendar="inline"
              data-mode="single"
              data-preset="2026-03-12"
            >
              <div className="cal-head">
                <button
                  className="cal-title"
                  data-cal-title
                  aria-haspopup="dialog"
                >
                  <span data-cal-label>March 2026</span>
                  <i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="cal-nav">
                  <button
                    className="btn btn--icon btn--sm"
                    data-variant="ghost"
                    data-cal-prev
                    aria-label="Previous month"
                  >
                    <i className="ico" data-i="chevron-left"></i>
                  </button>
                  <button
                    className="btn btn--icon btn--sm"
                    data-variant="ghost"
                    data-cal-next
                    aria-label="Next month"
                  >
                    <i className="ico" data-i="chevron-right"></i>
                  </button>
                </div>
              </div>
              <div className="cal-grid" data-cal-dows></div>
              <div
                className="cal-grid"
                data-cal-grid
                role="grid"
                aria-label="Calendar"
              ></div>
              <div className="cal-foot">
                <span data-cal-summary>Thu, Mar 12, 2026</span>
                <button
                  className="btn btn--sm"
                  data-variant="ghost"
                  data-cal-today
                >
                  Today
                </button>
              </div>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="calendar-days"></i>Range picker in a
              popover
            </div>
            <div className="field">
              <label className="label" htmlFor="due-trigger">
                Reporting period
              </label>
              <button
                className="select-trigger"
                id="due-trigger"
                data-datepicker="range"
                aria-haspopup="dialog"
                aria-expanded="false"
              >
                <i className="ico" data-i="calendar"></i>
                <span
                  className="select-value"
                  data-datepicker-value
                  data-placeholder="true"
                >
                  Choose a range
                </span>
                <i className="ico" data-i="chevron-down"></i>
              </button>
            </div>
            <div className="field">
              <label className="label" htmlFor="ship-trigger">
                Ship date
              </label>
              <button
                className="select-trigger"
                id="ship-trigger"
                data-datepicker="single"
                aria-haspopup="dialog"
                aria-expanded="false"
              >
                <i className="ico" data-i="calendar"></i>
                <span
                  className="select-value"
                  data-datepicker-value
                  data-placeholder="true"
                >
                  Not scheduled
                </span>
                <i className="ico" data-i="chevron-down"></i>
              </button>
            </div>
            <div className="row">
              <span className="badge" data-tone="outline">
                <i className="ico" data-i="keyboard"></i>
                <span className="key-cluster">
                  <i className="ico" data-i="arrow-left"></i>
                  <i className="ico" data-i="arrow-right"></i>
                  <i className="ico" data-i="arrow-up"></i>
                  <i className="ico" data-i="arrow-down"></i>
                </span>
                <span className="badge-sep">·</span>Enter
                <span className="badge-sep">·</span>Esc
              </span>
              <span className="badge" data-tone="outline">
                <i className="ico" data-i="calendar"></i>Mon-first, 6×7 grid
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
