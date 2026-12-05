import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { Avatar } from "./avatar";
import { Icon } from "./icon";

/** A scroll-snap track with arrows and a dot row; the dots are the state. */
export function Carousel({ slides }: { slides: { title: string; body: string; tone?: 1 | 2 | 3 | 4 | 5 }[] }) {
  const track = useRef<HTMLDivElement | null>(null);
  const target = useRef<number | null>(null);
  const settle = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    setIndex(clamped);
    target.current = clamped;
    if (settle.current) window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => { target.current = null; }, 420);
    const node = track.current;
    if (node) node.scrollTo({ left: clamped * node.clientWidth, behavior: "smooth" });
  };
  return (
    <div className="carousel">
      <div className="carousel-track" ref={track} onScroll={(event) => {
        const node = event.currentTarget;
        if (target.current !== null) return;
        const next = Math.round(node.scrollLeft / Math.max(1, node.clientWidth));
        if (next !== index) setIndex(next);
      }}>
        {slides.map((slide, i) => (
          <div className="carousel-slide" key={slide.title} data-tone={slide.tone || (i % 5) + 1}>
            <span className="carousel-overline">{"0" + (i + 1)}</span>
            <strong>{slide.title}</strong>
            <span>{slide.body}</span>
          </div>
        ))}
      </div>
      <div className="carousel-bar">
        <div className="carousel-dots">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className="carousel-dot"
              aria-label={"Go to slide " + (i + 1)}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="row" style={{ gap: 4 }}>
          <button type="button" className="btn btn--icon btn--sm" data-variant="outline" aria-label="Previous slide" disabled={index === 0} onClick={() => go(index - 1)}><Icon name="chevron-left" /></button>
          <button type="button" className="btn btn--icon btn--sm" data-variant="outline" aria-label="Next slide" disabled={index === slides.length - 1} onClick={() => go(index + 1)}><Icon name="chevron-right" /></button>
        </div>
      </div>
    </div>
  );
}

/** A single-series bar chart: grid, bars, labels. Values are proportions of the max. */
export function BarChart({ data, tone = "primary", height = 132 }: { data: { label: string; value: number }[]; tone?: "primary" | "success" | "warning"; height?: number }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className="chart" onMouseLeave={() => setHover(null)}>
      <div className="chart-plot" style={{ height }}>
        <div className="chart-grid" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="chart-bars">
          {data.map((point, i) => {
            const pct = Math.max(4, Math.round((point.value / max) * 100));
            const tall = pct > 78;
            return (
              <div
                className="chart-col"
                key={point.label}
                tabIndex={0}
                role="img"
                aria-label={point.label + ": " + point.value}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <div
                  className="chart-bar"
                  data-tone={tone}
                  data-dim={hover !== null && hover !== i ? "true" : undefined}
                  style={{ height: pct + "%", transitionDelay: i * 40 + "ms" }}
                />
                {hover === i ? (
                  <span
                    className="chart-tip"
                    style={tall ? { top: 2, bottom: "auto" } : { bottom: "calc(" + pct + "% + 7px)" }}
                  >
                    <span>{point.label}</span><b>{point.value}</b>
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div className="chart-axis">
        {data.map((point) => <span key={point.label}>{point.label}</span>)}
      </div>
    </div>
  );
}

/** Two panes and a handle that drags, or moves by arrow keys. */
export function Resizable({ left, right, initial = 46 }: { left: ReactNode; right: ReactNode; initial?: number }) {
  const [split, setSplit] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const drag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const box = ref.current;
    if (!box) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    const move = (moveEvent: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      const pct = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      setSplit(Math.max(18, Math.min(82, pct)));
    };
    const stop = () => {
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };
  return (
    <div className="resize" ref={ref} data-dragging={dragging ? "true" : undefined} style={{ "--split": split + "%" } as React.CSSProperties}>
      <div className="resize-pane"><div className="resize-inner">{left}</div></div>
      <button
        type="button"
        className="resize-handle"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panes"
        aria-valuenow={Math.round(split)}
        aria-valuemin={18}
        aria-valuemax={82}
        onPointerDown={drag}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") setSplit((v) => Math.max(18, v - 4));
          if (event.key === "ArrowRight") setSplit((v) => Math.min(82, v + 4));
        }}
      ><span /></button>
      <div className="resize-pane"><div className="resize-inner">{right}</div></div>
    </div>
  );
}

/** A viewport that owns its scrollbar, softening the cut edges. */
export function ScrollArea({ height = 150, children }: { height?: number; children: ReactNode }) {
  return <div className="scroll-area" style={{ maxHeight: height }}><div className="scroll-area-inner scroll">{children}</div></div>;
}

/** A sheet that slides in from an edge, over a scrim, closed by Escape or a press outside. */
export function Drawer({ open, onClose, title, description, side = "bottom", footer, children }: {
  open: boolean; onClose: () => void; title: ReactNode; description?: ReactNode;
  side?: "bottom" | "right"; footer?: ReactNode; children: ReactNode;
}) {
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const [entered, setEntered] = useState(false);
  const [drag, setDrag] = useState(0);
  const [settle, setSettle] = useState<null | { from: number; mode: "back" | "close" }>(null);
  const dragRef = useRef(0);
  const lastMove = useRef({ t: 0, y: 0 });
  const wasOpen = useRef(open);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      setMounted(true);
      setClosing(false);
      setSettle(null);
      /* The entry animation plays once; after that the sheet owns its position. */
      setEntered(false);
      const beat = window.setTimeout(() => setEntered(true), 280);
      return () => window.clearTimeout(beat);
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    setClosing(true);
    const timer = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
      setDrag(0);
      setSettle(null);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (side !== "bottom" || event.button !== 0) return;
    const origin = event.clientY;
    dragRef.current = 0;
    lastMove.current = { t: performance.now(), y: 0 };
    setSettle(null);
    const move = (moveEvent: PointerEvent) => {
      const y = Math.max(0, moveEvent.clientY - origin);
      dragRef.current = y;
      lastMove.current = { t: performance.now(), y };
      setDrag(y);
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      const distance = dragRef.current;
      const now = performance.now();
      const travel = lastMove.current;
      /* Release speed decides as much as distance: a flick is a dismissal. */
      const speed = now - travel.t > 90 ? 0 : (distance - travel.y) / Math.max(1, now - travel.t);
      dragRef.current = 0;
      setDrag(0);
      if (!distance) return;
      if (distance > 96 || (distance > 24 && speed > 0.6)) {
        /* From where the finger left it, not from the top: the gesture finishes. */
        setSettle({ from: distance, mode: "close" });
        wasOpen.current = false;
        window.setTimeout(() => {
          setSettle(null);
          setMounted(false);
          setClosing(false);
          onClose();
        }, 270);
        return;
      }
      setSettle({ from: distance, mode: "back" });
      window.setTimeout(() => setSettle(null), 360);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* older pointer */ }
  };

  return createPortal(
    <div className="ui-overlay" data-closing={closing ? "true" : undefined} role="presentation" onClick={onClose}>
      <div
        className="ui-drawer"
        data-side={side}
        data-closing={closing ? "true" : undefined}
        data-entered={entered ? "true" : undefined}
        data-settling={settle ? settle.mode : undefined}
        data-dragging={drag > 0 ? "true" : undefined}
        style={settle ? ({ "--drag-from": settle.from + "px" } as React.CSSProperties) : side === "bottom" && drag > 0 ? { translate: "0 " + drag + "px" } : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : "Drawer"}
        onClick={(event) => event.stopPropagation()}
      >
        {side === "bottom" ? (
          <div className="ui-drawer-grip" aria-hidden="true" onPointerDown={startDrag}><span /></div>
        ) : null}
        <header className="ui-drawer-head">
          <div>
            <strong>{title}</strong>
            {description ? <span>{description}</span> : null}
          </div>
          <button type="button" className="btn btn--icon btn--sm" data-variant="ghost" aria-label="Close" onClick={onClose}><Icon name="x" /></button>
        </header>
        <div className="ui-drawer-body">{children}</div>
        {footer ? <div className="ui-drawer-foot">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}

/** The confirm that asks twice: a card, a consequence, and a cancel that is the default. */
export function AlertDialog({ open, onClose, onConfirm, title, description, confirmLabel = "Delete", tone = "danger" }: {
  open: boolean; onClose: () => void; onConfirm?: () => void;
  title: ReactNode; description: ReactNode; confirmLabel?: string; tone?: "danger" | "warning";
}) {
  const [visible, setVisible] = useState(open);
  const [closing, setClosing] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  /* The card stays mounted for the length of its exit, then lets go. */
  useEffect(() => {
    if (open) {
      setVisible(true);
      setClosing(false);
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      return;
    }
    if (!visible) return;
    setClosing(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
      if (opener.current && opener.current.isConnected) opener.current.focus();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [open, visible]);

  /* A fresh onClose each render must not yank focus back to Cancel. */
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);

  /* Cancel takes focus, Escape closes, and Tab stays inside the card. The card only
     exists once `visible` is true, so that flag is part of the trigger. */
  useEffect(() => {
    if (!open || !visible) return;
    cancelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeRef.current(); return; }
      if (event.key !== "Tab" || !cardRef.current) return;
      const focusable = Array.from(cardRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"));
      if (focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, visible]);

  if (!visible) return null;
  return createPortal(
    <div className="ui-overlay ui-overlay--center" data-closing={closing ? "true" : undefined} role="presentation" onClick={onClose}>
      <div ref={cardRef} className="ui-alert-dialog" role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId} onClick={(event) => event.stopPropagation()}>
        <span className="ui-alert-icon" data-tone={tone}><Icon name={tone === "danger" ? "triangle-alert" : "circle-alert"} /></span>
        <strong id={titleId}>{title}</strong>
        <p id={descId}>{description}</p>
        <div className="ui-alert-actions">
          <button ref={cancelRef} type="button" className="btn" data-variant="outline" onClick={onClose}>Cancel</button>
          <button type="button" className="btn" data-variant={tone === "danger" ? "danger" : "primary"} onClick={() => { onConfirm?.(); onClose(); }}>{confirmLabel}</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** A framed navigation rail: header, groups, a footer row. */
export function MiniSidebar({ className }: { className?: string }) {
  const groups = [
    { label: "Workspace", items: [["Overview", "layout-grid", true], ["Members", "users", false], ["Billing", "credit-card", false]] },
    { label: "Settings", items: [["General", "settings", false], ["Integrations", "package", false]] },
  ] as const;
  return (
    <aside className={cn("mini-sidebar", className)} aria-label="Sidebar">
      <div className="mini-sidebar-brand"><span className="brand-mark"><Icon name="layers" /></span><strong>Ledger</strong></div>
      {groups.map((group) => (
        <div className="mini-sidebar-group" key={group.label}>
          <span className="mini-sidebar-label">{group.label}</span>
          {group.items.map(([label, icon, active]) => (
            <button key={label} type="button" className="mini-link" data-active={active ? "true" : undefined}>
              <Icon name={icon} />{label}
            </button>
          ))}
        </div>
      ))}
      <div className="mini-sidebar-foot">
        <Avatar initials="AR" size="sm" tone={3} />
        <span className="mini-sidebar-user"><strong>Amara</strong><span>Owner</span></span>
      </div>
    </aside>
  );
}