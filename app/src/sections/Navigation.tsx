import { useState } from "react";
import { Pagination } from "../components/ui/pagination";

// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Navigation() {
  const [page, setPage] = useState(2);
  return (
    <>
      <section className="section" id="navigation">
        <div className="section-head">
          <div>
            <h2>Navigation</h2>
          </div>
          <span className="section-anchor">07</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Tabs</div>
            <div className="tabs" data-tabs role="tablist">
              <span className="tabs-indicator"></span>
              <button
                className="tab"
                role="tab"
                aria-selected="true"
                data-panel="t-overview"
              >
                <i className="ico" data-i="file-text"></i>Overview
              </button>
              <button
                className="tab"
                role="tab"
                aria-selected="false"
                data-panel="t-activity"
              >
                <i className="ico" data-i="refresh-cw"></i>Activity
                <span className="tab-count">12</span>
              </button>
              <button
                className="tab"
                role="tab"
                aria-selected="false"
                data-panel="t-settings"
              >
                <i className="ico" data-i="settings"></i>Settings
              </button>
            </div>
            <div className="tab-panel" data-panel-body="t-overview">
              <p className="tile-note">
                Twelve documents, three editors, one shared draft. The indicator
                slides on a spring-ish curve and shortens to the label width.
              </p>
            </div>
            <div className="tab-panel" data-panel-body="t-activity" hidden>
              <p className="tile-note">
                Mina published “Q1 planning” 12 minutes ago. Priya left 4
                comments.
              </p>
            </div>
            <div className="tab-panel" data-panel-body="t-settings" hidden>
              <p className="tile-note">
                Visibility, exports and retention live here.
              </p>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Breadcrumb &amp; pagination</div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#top">Ledger</a>
              <i className="ico" data-i="chevron-right"></i>
              <a href="#navigation">Components</a>
              <i className="ico" data-i="chevron-right"></i>
              <a href="#navigation">Data</a>
              <i className="ico" data-i="chevron-right"></i>
              <span className="here">Members</span>
            </nav>
            <Pagination
              page={page}
              pages={9}
              onChange={setPage}
              label="Example pagination"
            />
            <div className="tile-title" style={{ marginTop: "8px" }}>
              Steps
            </div>
            <div className="steps">
              <div className="step" data-state="done">
                <span className="step-dot">
                  <i className="ico" data-i="check"></i>
                </span>
                Account
              </div>
              <span className="step-line"></span>
              <div className="step" data-state="current">
                <span className="step-dot">2</span>Workspace
              </div>
              <span className="step-line"></span>
              <div className="step" data-state="todo">
                <span className="step-dot">3</span>Invite
              </div>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Accordion</div>
            <div className="accordion" data-accordion>
              <div className="acc-item">
                <button className="acc-trigger" aria-expanded="true">
                  What is Ledger UI?
                  <i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="acc-panel" data-state="open">
                  <div>
                    <div className="acc-body">
                      A single HTML file holding tokens, thirteen component
                      families and the behaviour that makes them work together.
                      No build step, no framework, no native chrome.
                    </div>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-trigger" aria-expanded="false">
                  Is it accessible?<i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="acc-panel" data-state="closed">
                  <div>
                    <div className="acc-body">
                      Every custom control keeps a real input underneath or
                      exposes the matching ARIA role, and all layers trap focus,
                      restore it on close, and answer Escape.
                    </div>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-trigger" aria-expanded="false">
                  How do I theme it?
                  <i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="acc-panel" data-state="closed">
                  <div>
                    <div className="acc-body">
                      Set the eleven colour tokens on <code>:root</code> and{" "}
                      <code>[data-theme="dark"]</code>. Radii, motion and
                      spacing come from the same block.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="tile-title" style={{ marginTop: "6px" }}>
              Multiple open
            </div>
            <div className="accordion" data-accordion data-multiple>
              <div className="acc-item">
                <button className="acc-trigger" aria-expanded="true">
                  Weekly digest<i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="acc-panel" data-state="open">
                  <div>
                    <div className="acc-body">
                      A short summary every Friday morning. This group keeps
                      every open row open.
                    </div>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-trigger" aria-expanded="true">
                  Product news<i className="ico" data-i="chevron-down"></i>
                </button>
                <div className="acc-panel" data-state="open">
                  <div>
                    <div className="acc-body">
                      Release notes when something ships. Add{" "}
                      <code>data-multiple</code> to opt in; without it the
                      previous row closes.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
