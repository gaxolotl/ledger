import { useState } from "react";
import { Button } from "../components/ui/button";
import { Alert, Separator, Spinner } from "../components/ui/extras";
import { AlertDialog } from "../components/ui/media";
import CodeBlock from "../components/CodeBlock";

export default function Feedback() {
  const [dismissed, setDismissed] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [deleted, setDeleted] = useState(false);
  return (
    <>
      <section className="section" id="feedback">
        <div className="section-head">
          <div>
            <h2>Feedback</h2>
          </div>
          <span className="section-anchor">09</span>
        </div>

        <div className="tiles">
          <div className="tile">
            <div className="tile-title">Alert</div>
            <div style={{ display: "grid", gap: 7 }}>
              <Alert tone="info" title="Sync is paused">
                Two files changed on another device. Resolve them to continue.
              </Alert>
              <Alert tone="success" title="Draft published">
                Everyone in Workspace can read it now.
              </Alert>
              <Alert tone="warning" title="Near the limit">
                9 of 10 seats are in use on the team plan.
              </Alert>
              <Alert tone="danger" title="Upload failed">
                The receipt is 12 MB; the limit is 10 MB.
              </Alert>
            </div>
            {dismissed ? (
              <button
                type="button"
                className="btn btn--sm"
                data-variant="ghost"
                onClick={() => setDismissed(false)}
              >
                Bring the banner back
              </button>
            ) : (
              <Alert tone="info" onDismiss={() => setDismissed(true)}>
                Dismissible from the keyboard: the close button is a real
                control with a name.
              </Alert>
            )}
            <CodeBlock
              lang="tsx"
              code={[
                '<Alert tone="success" title="Draft published">',
                "  Everyone in Workspace can read it now.",
                "</Alert>",
              ].join("\n")}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Spinner</div>
            <div className="row" style={{ gap: 14, alignItems: "center" }}>
              <span
                className="row"
                style={{
                  gap: 6,
                  alignItems: "center",
                  fontSize: 12,
                  color: "var(--secondary-foreground)",
                }}
              >
                <Spinner size="sm" /> Small
              </span>
              <span
                className="row"
                style={{
                  gap: 6,
                  alignItems: "center",
                  fontSize: 12,
                  color: "var(--secondary-foreground)",
                }}
              >
                <Spinner /> Medium
              </span>
              <span
                className="row"
                style={{
                  gap: 6,
                  alignItems: "center",
                  fontSize: 12,
                  color: "var(--secondary-foreground)",
                }}
              >
                <Spinner size="lg" /> Large
              </span>
            </div>
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <Button icon="arrow-up-right" loading>
                Saving
              </Button>
              <Button variant="outline" icon="folder-sync" loading>
                Syncing
              </Button>
            </div>
            <CodeBlock
              lang="tsx"
              code={'<Button icon="arrow-up-right" loading>Saving</Button>'}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Separator</div>
            <p className="tile-note" style={{ margin: 0 }}>
              Above the line
            </p>
            <Separator />
            <p className="tile-note" style={{ margin: 0 }}>
              Below the line
            </p>
            <Separator label="or continue with" />
            <div className="row" style={{ gap: 10, alignItems: "center" }}>
              <span className="badge" data-tone="primary">
                Draft
              </span>
              <Separator orientation="vertical" />
              <span className="badge" data-tone="success">
                Live
              </span>
              <Separator orientation="vertical" />
              <span className="badge" data-tone="warning">
                Review
              </span>
            </div>
            <CodeBlock
              lang="tsx"
              code={'<Separator label="or continue with" />'}
            />
          </div>

          <div className="tile">
            <div className="tile-title">Alert dialog</div>
            <div
              className="row"
              style={{ gap: 6, alignItems: "center", flexWrap: "wrap" }}
            >
              <Button
                variant="danger"
                icon="trash-2"
                onClick={() => setConfirm(true)}
              >
                Delete 3 files
              </Button>
            </div>
            <CodeBlock
              lang="tsx"
              code={[
                "<AlertDialog",
                "  open={open}",
                "  onClose={close}",
                '  title="Delete 3 files?"',
                '  description="They move to Trash for 30 days."',
                "/>",
              ].join("\n")}
            />
          </div>
        </div>
      </section>

      <AlertDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => setDeleted(true)}
        title="Delete 3 files?"
        description="They move to Trash for 30 days. Shared links stop working immediately."
        confirmLabel="Delete files"
      />
    </>
  );
}
