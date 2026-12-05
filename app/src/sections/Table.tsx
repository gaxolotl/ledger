import { Avatar } from "../components/ui/avatar";

// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Table() {
  return (
    <>
      <section className="section" id="table">
        <div className="section-head">
          <div>
            <h2>Data table</h2>
          </div>
          <span className="section-anchor">05</span>
        </div>

        <div className="tile tile--flush tile--table">
          <div className="tile-head">
            <div className="spread" style={{ gap: "12px", flexWrap: "wrap" }}>
              <div className="row" style={{ gap: "8px" }}>
                <div className="input" style={{ width: "190px" }}>
                  <i className="ico" data-i="search"></i>
                  <input id="table-search" placeholder="Filter members…" />
                </div>
                <button
                  className="btn"
                  data-variant="outline"
                  data-menu="filter-menu"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <i className="ico" data-i="filter"></i>Status{" "}
                  <i className="ico" data-i="chevron-down"></i>
                </button>
                <span
                  className="badge"
                  data-tone="outline"
                  data-sort-label
                  hidden
                ></span>
              </div>
              <div className="row">
                <button
                  className="btn btn--sm"
                  data-variant="ghost"
                  data-toast="export"
                >
                  <i className="ico" data-i="download"></i>Export
                </button>
                <button
                  className="btn btn--sm"
                  data-variant="primary"
                  data-dialog-open="invite-dialog"
                >
                  <i className="ico" data-i="user-plus"></i>Invite
                </button>
              </div>
            </div>
          </div>
          <div className="tile-body">
            <div
              className="table-wrap scroll"
              id="member-table-wrap"
              style={{ maxHeight: "264px" }}
            >
              <table className="table" id="member-table">
                <thead>
                  <tr>
                    <th style={{ width: "34px" }}>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-check-all
                          aria-label="Select all"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </th>
                    <th>
                      <button className="th-sort" data-sort="name">
                        Member
                        <span className="sort-glyph">
                          <i></i>
                          <i></i>
                        </span>
                      </button>
                    </th>
                    <th>
                      <button className="th-sort" data-sort="role">
                        Role
                        <span className="sort-glyph">
                          <i></i>
                          <i></i>
                        </span>
                      </button>
                    </th>
                    <th>
                      <button className="th-sort" data-sort="status">
                        Status
                        <span className="sort-glyph">
                          <i></i>
                          <i></i>
                        </span>
                      </button>
                    </th>
                    <th className="num">
                      <button className="th-sort" data-sort="active">
                        Last active
                        <span className="sort-glyph">
                          <i></i>
                          <i></i>
                        </span>
                      </button>
                    </th>
                    <th style={{ width: "44px" }}>
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody id="member-rows">
                  <tr
                    data-name="Avery Rhodes"
                    data-role="Owner"
                    data-status="Active"
                    data-active="2026-03-11"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Avery Rhodes"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="AR" size="sm" tone={4} />
                        <span className="meta">
                          Avery Rhodes<small>avery@ledger.studio</small>
                        </span>
                      </div>
                    </td>
                    <td>Owner</td>
                    <td>
                      <span className="badge" data-tone="success">
                        <span className="badge-dot"></span>Active
                      </span>
                    </td>
                    <td className="num">Mar 11</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Avery Rhodes"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                  <tr
                    data-name="Mina Kato"
                    data-role="Editor"
                    data-status="Active"
                    data-active="2026-03-09"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Mina Kato"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="MK" size="sm" tone={1} />
                        <span className="meta">
                          Mina Kato<small>mina@ledger.studio</small>
                        </span>
                      </div>
                    </td>
                    <td>Editor</td>
                    <td>
                      <span className="badge" data-tone="success">
                        <span className="badge-dot"></span>Active
                      </span>
                    </td>
                    <td className="num">Mar 9</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Mina Kato"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                  <tr
                    data-name="Tobias Lang"
                    data-role="Viewer"
                    data-status="Invited"
                    data-active="2026-03-02"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Tobias Lang"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="TL" size="sm" tone={2} />
                        <span className="meta">
                          Tobias Lang<small>tobias@acme.co</small>
                        </span>
                      </div>
                    </td>
                    <td>Viewer</td>
                    <td>
                      <span className="badge" data-tone="warning">
                        <span className="badge-dot"></span>Invited
                      </span>
                    </td>
                    <td className="num">Mar 2</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Tobias Lang"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                  <tr
                    data-name="Priya Raman"
                    data-role="Editor"
                    data-status="Active"
                    data-active="2026-02-27"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Priya Raman"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="PR" size="sm" tone={3} />
                        <span className="meta">
                          Priya Raman<small>priya@ledger.studio</small>
                        </span>
                      </div>
                    </td>
                    <td>Editor</td>
                    <td>
                      <span className="badge" data-tone="success">
                        <span className="badge-dot"></span>Active
                      </span>
                    </td>
                    <td className="num">Feb 27</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Priya Raman"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                  <tr
                    data-name="Jonas Weber"
                    data-role="Viewer"
                    data-status="Suspended"
                    data-active="2026-01-19"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Jonas Weber"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="JW" size="sm" tone={5} />
                        <span className="meta">
                          Jonas Weber<small>jonas@acme.co</small>
                        </span>
                      </div>
                    </td>
                    <td>Viewer</td>
                    <td>
                      <span className="badge" data-tone="danger">
                        <span className="badge-dot"></span>Suspended
                      </span>
                    </td>
                    <td className="num">Jan 19</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Jonas Weber"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                  <tr
                    data-name="Sofia Marino"
                    data-role="Editor"
                    data-status="Active"
                    data-active="2026-03-10"
                  >
                    <td>
                      <label className="check">
                        <input
                          type="checkbox"
                          data-row-check
                          aria-label="Select Sofia Marino"
                        />
                        <span className="check-box">
                          <i className="ico" data-i="check"></i>
                        </span>
                      </label>
                    </td>
                    <td>
                      <div className="cell-user">
                        <Avatar initials="SM" size="sm" tone={1} />
                        <span className="meta">
                          Sofia Marino<small>sofia@ledger.studio</small>
                        </span>
                      </div>
                    </td>
                    <td>Editor</td>
                    <td>
                      <span className="badge" data-tone="success">
                        <span className="badge-dot"></span>Active
                      </span>
                    </td>
                    <td className="num">Mar 10</td>
                    <td className="cell-actions">
                      <button
                        className="btn btn--icon btn--sm"
                        data-variant="ghost"
                        data-row-menu
                        aria-label="Actions for Sofia Marino"
                        aria-haspopup="menu"
                      >
                        <i className="ico" data-i="ellipsis"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="empty" id="table-empty" hidden>
                <div className="empty-icon">
                  <i className="ico" data-i="search"></i>
                </div>
                <strong>No members match</strong>
                <p>Try a different name, or clear the status filter.</p>
                <button
                  className="btn btn--sm"
                  data-variant="outline"
                  id="table-reset"
                  style={{ marginTop: "6px" }}
                >
                  Clear filters
                </button>
              </div>
            </div>

            <div className="spread" style={{ marginTop: "12px" }}>
              <span className="tile-note" id="table-selection">
                0 of 6 selected
              </span>
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled
                  aria-label="Previous page"
                >
                  <i className="ico" data-i="chevron-left"></i>
                </button>
                <button className="page-btn" aria-current="page">
                  1
                </button>
                <button className="page-btn">2</button>
                <button className="page-btn">3</button>
                <button className="page-btn" aria-label="Next page">
                  <i className="ico" data-i="chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
