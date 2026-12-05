import { Avatar } from "../components/ui/avatar";
import CodeBlock from "../components/CodeBlock";

// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Surfaces() {
  return (
    <>
      <section className="section" id="surfaces">
        <div className="section-head">
          <div>
            <h2>Surfaces</h2>
          </div>
          <span className="section-anchor">06</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Badges</div>
            <div className="row">
              <span className="badge">
                <span className="badge-dot"></span>Draft
              </span>
              <span className="badge" data-tone="primary">
                In review
              </span>
              <span className="badge" data-tone="success">
                <i className="ico" data-i="circle-check"></i>Shipped
              </span>
              <span className="badge" data-tone="warning">
                <i className="ico" data-i="clock"></i>Pending
              </span>
              <span className="badge" data-tone="danger">
                <i className="ico" data-i="circle-alert"></i>Blocked
              </span>
              <span className="badge" data-tone="outline">
                External
              </span>
            </div>
            <div className="tile-title" style={{ marginTop: "6px" }}>
              Avatars
            </div>
            <div className="row-lg">
              <div className="avatar-group">
                <Avatar initials="MK" size="lg" tone={1} />
                <Avatar initials="TL" size="lg" tone={2} />
                <Avatar initials="PR" size="lg" tone={3} />
                <span className="avatar avatar--lg avatar-more">
                  <span>+5</span>
                </span>
              </div>
              <Avatar initials="AR" size="xl" tone={4} />
              <Avatar initials="JW" tone={5} />
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Progress</div>
            <div className="stack-sm">
              <div className="spread">
                <span className="tile-note">Storage</span>
                <span className="tile-note mono">68%</span>
              </div>
              <div className="progress">
                <span style={{ width: "68%" }}></span>
              </div>
              <div className="spread" style={{ marginTop: "6px" }}>
                <span className="tile-note">Seats</span>
                <span className="tile-note mono">92%</span>
              </div>
              <div className="progress" data-tone="warning">
                <span style={{ width: "92%" }}></span>
              </div>
              <div className="spread" style={{ marginTop: "6px" }}>
                <span className="tile-note">Uptime</span>
                <span className="tile-note mono">99.98%</span>
              </div>
              <div className="progress" data-tone="success">
                <span style={{ width: "99.98%" }}></span>
              </div>
            </div>
            <div className="tile-title" style={{ marginTop: "6px" }}>
              Loading
            </div>
            <div className="stack-sm">
              <div
                className="skeleton"
                style={{ height: "10px", width: "62%" }}
              ></div>
              <div
                className="skeleton"
                style={{ height: "10px", width: "88%" }}
              ></div>
              <div
                className="skeleton"
                style={{ height: "10px", width: "44%" }}
              ></div>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Stat card</div>
            <div className="spread">
              <div>
                <div className="overline">Monthly revenue</div>
                <div
                  className="tabular"
                  style={{
                    fontSize: "26px",
                    fontWeight: "600",
                    letterSpacing: "-0.02em",
                    marginTop: "2px",
                  }}
                >
                  $48,120
                </div>
              </div>
              <span className="badge" data-tone="success">
                <i className="ico" data-i="arrow-up"></i>12.4%
              </span>
            </div>
            <div className="progress progress--sm" style={{ marginTop: "2px" }}>
              <span style={{ width: "74%" }}></span>
            </div>
            <div className="spread">
              <span className="tile-note">vs. $42,800 last month</span>
              <span className="tile-note mono">74% of target</span>
            </div>
          </div>
        </div>

        <div className="tiles" style={{ marginTop: "16px" }}>
          <div className="tile">
            <div className="tile-title">List rows</div>
            <div className="stack-sm" style={{ gap: "2px" }}>
              <button className="side-link" style={{ height: "34px" }}>
                <Avatar initials="PR" size="sm" tone={3} />
                Priya Raman<span className="side-count">Editor</span>
              </button>
              <button className="side-link" style={{ height: "34px" }}>
                <Avatar initials="MK" size="sm" tone={1} />
                Mina Kato<span className="side-count">Editor</span>
              </button>
              <button className="side-link" style={{ height: "34px" }}>
                <Avatar initials="TL" size="sm" tone={2} />
                Tobias Lang<span className="side-count">Viewer</span>
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Empty state</div>
            <div className="empty" style={{ padding: "6px 0 10px" }}>
              <div className="empty-icon">
                <i className="ico" data-i="inbox"></i>
              </div>
              <strong>No drafts yet</strong>
              <p>Drafts you start will appear here until they are published.</p>
              <button
                className="btn btn--sm"
                data-variant="outline"
                style={{ marginTop: "6px" }}
              >
                <i className="ico" data-i="plus"></i>New draft
              </button>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">Keys &amp; code</div>
            <div className="row">
              <span className="kbd">
                <i className="ico" data-i="command"></i>
              </span>
              <span className="kbd">
                <span className="kbd-key">K</span>
              </span>
              <span className="kbd">
                <i className="ico" data-i="shift"></i>
              </span>
              <span className="kbd">
                <span className="kbd-key">Tab</span>
              </span>
              <span className="kbd">
                <span className="kbd-key">Esc</span>
              </span>
            </div>
            <CodeBlock
              bar={false}
              highlight={false}
              label="HTML"
              lang="html"
              code={
                '<button class="btn" data-variant="primary">\n  <i class="ico" data-i="plus"></i>New\n</button>'
              }
            />
          </div>

          <div className="tile">
            <div className="tile-title">Profile picture</div>
            <div className="row-lg">
              <Avatar initials="MK" size="sm" status="online" />
              <Avatar initials="TL" tone={2} status="away" />
              <Avatar initials="PR" tone={3} size="lg" shape="square" />
              <Avatar initials="AR" tone={4} size="xl" status="online" />
            </div>
            <div className="row-lg">
              <Avatar initials="JW" tone={5} />
              <Avatar initials="SM" tone={2} size="lg" />
              <Avatar initials="PR" tone={3} size="xl" shape="square" />
            </div>
            <CodeBlock
              lang="tsx"
              code={`<Avatar initials="MK" size="md" tone={1} status="online" />`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
