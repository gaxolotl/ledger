import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

/**
 * Page numbers with a live gap: the ellipsis is a button, and pressing it turns
 * into a one-number input in the same slot. Enter or a click outside commits,
 * Escape puts the dots back. Nothing moves around the pagination while it is open.
 */
export function Pagination({ page, pages, onChange, label = "Pagination" }: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
  label?: string;
}) {
  const [jump, setJump] = useState<null | "start" | "end">(null);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement | null>(null);
  const settled = useRef(false);

  useEffect(() => {
    if (!jump) return;
    settled.current = false;
    setDraft("");
    input.current?.focus();
    input.current?.select();
  }, [jump]);

  const commit = () => {
    if (settled.current) return;
    settled.current = true;
    const next = Math.round(Number(draft));
    if (draft.trim() !== "" && Number.isFinite(next) && next >= 1 && next <= pages && next !== page) onChange(next);
    setJump(null);
  };
  const cancel = () => {
    settled.current = true;
    setJump(null);
  };

  const slots: (number | "start" | "end")[] = [];
  const windowStart = Math.max(2, page - 1);
  const windowEnd = Math.min(pages - 1, page + 1);
  slots.push(1);
  if (windowStart > 2) slots.push("start");
  for (let n = windowStart; n <= windowEnd; n += 1) slots.push(n);
  if (windowEnd < pages - 1) slots.push("end");
  slots.push(pages);

  const jumpField = (side: "start" | "end") => (
    <span className="page-jump">
      <input
        ref={input}
        type="number"
        min={1}
        max={pages}
        inputMode="numeric"
        placeholder="…"
        title="Jump to a page"
        value={draft}
        aria-label={side === "start" ? "Go to page" : "Go to page"}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") { event.preventDefault(); commit(); }
          if (event.key === "Escape") { event.preventDefault(); cancel(); }
        }}
        onBlur={commit}
      />
    </span>
  );

  return (
    <nav className="pagination" aria-label={label}>
      <button type="button" className="page-btn" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <Icon name="chevron-left" />
      </button>
      {slots.map((slot) => {
        if (slot === "start" || slot === "end") {
          if (jump === slot) return <span key={slot + "-jump"}>{jumpField(slot)}</span>;
          return (
            <button key={slot + "-gap"} type="button" className="page-btn page-gap" aria-label="Jump to a page" onClick={() => setJump(slot)}>
              <span aria-hidden="true">…</span>
            </button>
          );
        }
        return (
          <button key={slot} type="button" className="page-btn" aria-current={slot === page ? "page" : undefined} onClick={() => slot !== page && onChange(slot)}>
            {slot}
          </button>
        );
      })}
      <button type="button" className="page-btn" aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        <Icon name="chevron-right" />
      </button>
    </nav>
  );
}
