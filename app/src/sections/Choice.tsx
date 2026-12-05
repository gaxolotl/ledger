// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Choice() {
  return (
    <>
      <section className="section" id="choice">
        <div className="section-head">
          <div>
            <h2>Choice &amp; value</h2>
          </div>
          <span className="section-anchor">03</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Checkbox &amp; radio</div>
            <label className="check">
              <input type="checkbox" defaultChecked />
              <span className="check-box">
                <i className="ico" data-i="check"></i>
              </span>
              <span className="check-text">
                Publish to changelog
                <small>Visible to everyone in the workspace.</small>
              </span>
            </label>
            <label className="check">
              <input type="checkbox" />
              <span className="check-box">
                <i className="ico" data-i="check"></i>
              </span>
              <span className="check-text">Notify subscribers</span>
            </label>
            <label className="check">
              <input type="checkbox" id="cb-partial" />
              <span className="check-box">
                <i className="ico" data-i="check"></i>
                <i className="ico check-minus" data-i="minus"></i>
              </span>
              <span className="check-text">
                Beta features<small>3 of 4 enabled.</small>
              </span>
            </label>
            <hr className="divider" />
            <label className="check">
              <input type="radio" name="plan" defaultChecked />
              <span className="radio-dot"></span>
              <span className="check-text">Monthly billing</span>
            </label>
            <label className="check">
              <input type="radio" name="plan" />
              <span className="radio-dot"></span>
              <span className="check-text">
                Annual billing<small>Two months free.</small>
              </span>
            </label>
          </div>

          <div className="tile">
            <div className="tile-title">Radio cards</div>
            <div className="radio-cards">
              <label className="radio-card">
                <input type="radio" name="theme-choice" defaultChecked />
                <i className="ico" data-i="monitor"></i>
                <span className="radio-card-title">Match system</span>
                <span className="radio-card-desc">
                  Follows the OS appearance.
                </span>
              </label>
              <label className="radio-card">
                <input type="radio" name="theme-choice" />
                <i className="ico" data-i="sun"></i>
                <span className="radio-card-title">Light</span>
                <span className="radio-card-desc">Warm paper surfaces.</span>
              </label>
              <label className="radio-card">
                <input type="radio" name="theme-choice" />
                <i className="ico" data-i="moon"></i>
                <span className="radio-card-title">Dark</span>
                <span className="radio-card-desc">
                  Ink surfaces, same contrast.
                </span>
              </label>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Switches</div>
            <div className="switch-row">
              <span className="switch-row-text">
                Two-factor auth<small>Required for admins.</small>
              </span>
              <button
                className="switch"
                role="switch"
                aria-checked="true"
                aria-label="Two-factor auth"
              ></button>
            </div>
            <div className="switch-row">
              <span className="switch-row-text">
                Weekly digest<small>Mondays at 09:00.</small>
              </span>
              <button
                className="switch"
                role="switch"
                aria-checked="false"
                aria-label="Weekly digest"
              ></button>
            </div>
            <div className="switch-row">
              <span className="switch-row-text">
                Public API<small>Rate limited to 60/min.</small>
              </span>
              <button
                className="switch"
                role="switch"
                aria-checked="true"
                aria-label="Public API"
              ></button>
            </div>
          </div>
        </div>

        <div className="tiles" style={{ marginTop: "16px" }}>
          <div className="tile">
            <div className="tile-title">Segmented &amp; chips</div>
            <div className="row">
              <div className="segmented" data-segmented role="tablist">
                <span className="segmented-thumb" aria-hidden="true"></span>
                <button role="tab" aria-selected="true">
                  <i className="ico" data-i="layout-grid"></i>Grid
                </button>
                <button role="tab" aria-selected="false">
                  <i className="ico" data-i="list"></i>List
                </button>
                <button role="tab" aria-selected="false">
                  <i className="ico" data-i="calendar"></i>Calendar
                </button>
              </div>
            </div>
            <div className="row">
              <button className="chip" aria-pressed="true">
                <span className="badge-dot"></span>All
              </button>
              <button className="chip" aria-pressed="false">
                Draft
              </button>
              <button className="chip" aria-pressed="false">
                In review
              </button>
              <button className="chip" aria-pressed="false">
                Shipped
              </button>
            </div>
            <div className="row">
              <span className="chip">
                Design
                <button className="chip-remove" aria-label="Remove">
                  <i className="ico" data-i="x"></i>
                </button>
              </span>
              <span className="chip">
                Engineering
                <button className="chip-remove" aria-label="Remove">
                  <i className="ico" data-i="x"></i>
                </button>
              </span>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Slider</div>
            <div className="field">
              <div className="spread">
                <label className="label" htmlFor="sl-vol">
                  Volume
                </label>
                <span className="slider-num">
                  <input
                    data-slider-in="sl-vol"
                    inputMode="numeric"
                    defaultValue="40"
                    aria-label="Volume value"
                  />
                </span>
              </div>
              <div
                className="slider"
                data-slider="sl-vol"
                data-min="0"
                data-max="100"
                data-step="1"
                data-value="40"
                role="slider"
                tabIndex={0}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={40}
                aria-label="Volume"
              >
                <div className="slider-track">
                  <div className="slider-fill"></div>
                  <div className="slider-thumb"></div>
                </div>
              </div>
              <div className="slider-values">
                <span>0</span>
                <span>100</span>
              </div>
            </div>
            <div className="field">
              <div className="spread">
                <label className="label" htmlFor="sl-range">
                  Price range
                </label>
                <span className="slider-num">
                  <span className="slider-cur">$</span>
                  <input
                    data-slider-in="sl-range"
                    data-index="0"
                    inputMode="numeric"
                    defaultValue="200"
                    aria-label="Minimum price"
                  />
                  <span className="slider-dash">–</span>
                  <span className="slider-cur">$</span>
                  <input
                    data-slider-in="sl-range"
                    data-index="1"
                    inputMode="numeric"
                    defaultValue="640"
                    aria-label="Maximum price"
                  />
                </span>
              </div>
              <div
                className="slider"
                data-slider="sl-range"
                data-min="0"
                data-max="1000"
                data-step="20"
                data-value="200"
                data-value2="640"
                role="group"
                aria-label="Price range"
              >
                <div className="slider-track">
                  <div className="slider-fill"></div>
                  <div
                    className="slider-thumb"
                    data-thumb="0"
                    tabIndex={0}
                    role="slider"
                    aria-label="Minimum price"
                  ></div>
                  <div
                    className="slider-thumb"
                    data-thumb="1"
                    tabIndex={0}
                    role="slider"
                    aria-label="Maximum price"
                  ></div>
                </div>
              </div>
              <div className="slider-values">
                <span>$0</span>
                <span>$1,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
