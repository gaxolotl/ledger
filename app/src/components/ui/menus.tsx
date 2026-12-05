import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";
import { useOutside } from "./extras";

export interface MenuItem {
  label?: string;
  icon?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

function MenuButtons({ items, onDone }: { items: MenuItem[]; onDone: () => void }) {
  return (
    <>
      {items.map((item, index) =>
        item.separator ? (
          <div className="mb-sep" key={"sep" + index} role="separator" />
        ) : (
          <button
            key={item.label || index}
            type="button"
            role="menuitem"
            className="mb-item"
            disabled={item.disabled}
            data-danger={item.danger ? "true" : undefined}
            onClick={() => { item.onSelect?.(); onDone(); }}
          >
            {item.icon ? <Icon name={item.icon} /> : <span className="mb-icon" />}
            <span className="mb-label">{item.label}</span>
            {item.shortcut ? <span className="mb-keys">{item.shortcut}</span> : null}
          </button>
        ),
      )}
    </>
  );
}

interface FloatingProps {
  open: boolean;
  /** The trigger the panel hangs off, or a pointer position for a context menu. */
  anchorEl?: HTMLElement | null;
  point?: { x: number; y: number } | null;
  panelRef: RefObject<HTMLDivElement | null>;
  className?: string;
  role?: string;
  offset?: number;
  align?: "start" | "end";
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  children?: ReactNode;
}

/**
 * Menus are painted on the browser, not inside the tile that holds the trigger.
 * A panel nested in the page loses to whatever sits later in the document — a code
 * block, the next tile, a sticky bar — and gets sliced at its neighbour. Lifted out
 * to the body it is fixed to the viewport, so it always floats above the layout.
 */
function Floating({ open, anchorEl = null, point = null, panelRef, className, role, offset = 4, align = "start", onMouseEnter, onMouseLeave, children }: FloatingProps) {
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    if (!open) { setPos(null); return; }
    const place = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const margin = 8;
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      let left = 0;
      let top = 0;
      if (point) {
        left = point.x;
        top = point.y;
      } else if (anchorEl) {
        const box = anchorEl.getBoundingClientRect();
        left = align === "end" ? box.right - width : box.left;
        top = box.bottom + offset;
        if (top + height > window.innerHeight - margin) {
          const above = box.top - height - offset;
          top = above >= margin ? above : Math.max(margin, window.innerHeight - height - margin);
        }
      } else {
        return;
      }
      left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
      top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));
      const round = { left: Math.round(left), top: Math.round(top) };
      setPos((prev) => (prev && prev.left === round.left && prev.top === round.top ? prev : round));
    };
    place();
    const frame = window.requestAnimationFrame(place);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, anchorEl, point?.x, point?.y, align, offset, panelRef]);

  if (!open) return null;
  return createPortal(
    <div
      ref={panelRef}
      className={cn("float-panel", className)}
      role={role}
      style={{ left: pos ? pos.left : 0, top: pos ? pos.top : 0, visibility: pos ? "visible" : "hidden" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>,
    document.body,
  );
}

/** A horizontal bar of menus; one open at a time, Escape or an outside press closes it. */
export function Menubar({ menus, label = "Menubar" }: { menus: { label: string; items: MenuItem[] }[]; label?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const ref = useOutside<HTMLDivElement>(open !== null, () => setOpen(null), panelRef);
  return (
    <div className="menubar" role="menubar" aria-label={label} ref={ref}>
      {menus.map((menu, index) => (
        <div className="menubar-item" key={menu.label} onMouseOver={() => { if (open !== null) setOpen(index); }}>
          <button
            ref={(el) => { triggers.current[index] = el; }}
            type="button"
            className="menubar-trigger"
            aria-haspopup="menu"
            aria-expanded={open === index}
            data-open={open === index ? "true" : undefined}
            onClick={() => setOpen(open === index ? null : index)}
          >
            {menu.label}
          </button>
        </div>
      ))}
      <Floating
        open={open !== null}
        anchorEl={open !== null ? triggers.current[open] : null}
        panelRef={panelRef}
        className="mb-panel"
        role="menu"
      >
        {open !== null ? <MenuButtons items={menus[open].items} onDone={() => setOpen(null)} /> : null}
      </Floating>
    </div>
  );
}

/** Right-click anywhere in the zone: the same list, placed at the pointer. */
export function ContextMenu({ children, items, className }: { children: ReactNode; items: MenuItem[]; className?: string }) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const ref = useOutside<HTMLDivElement>(at !== null, () => setAt(null), panelRef);
  useEffect(() => {
    if (!at) return;
    const close = () => setAt(null);
    window.addEventListener("scroll", close, true);
    return () => window.removeEventListener("scroll", close, true);
  }, [at]);
  return (
    <div
      className={cn("ctx-zone", className)}
      ref={ref}
      onContextMenu={(event) => {
        event.preventDefault();
        setAt({ x: event.clientX, y: event.clientY });
      }}
      onClick={() => { if (at) setAt(null); }}
    >
      {children}
      <Floating open={at !== null} point={at} panelRef={panelRef} className="ctx-panel">
        <div className="mb-panel" role="menu">
          <MenuButtons items={items} onDone={() => setAt(null)} />
        </div>
      </Floating>
    </div>
  );
}

export interface NavMenuItem { label: string; panel: ReactNode; }

/** A row of top-level links that open a panel of their own. */
export function NavigationMenu({ items }: { items: NavMenuItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const timer = useRef<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const ref = useOutside<HTMLDivElement>(open !== null, () => setOpen(null), panelRef);
  const enter = (index: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    if (open === index) return;
    /* The nav rows are links, not a menubar: a hover opens one even before a click. */
    if (open !== null) { setOpen(index); return; }
    timer.current = window.setTimeout(() => setOpen(index), 110);
  };
  const leave = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 140);
  };
  return (
    <nav className="nav-menu" aria-label="Product" ref={ref} onMouseLeave={leave}>
      {items.map((item, index) => (
        <div className="nav-menu-item" key={item.label} onMouseOver={() => enter(index)}>
          <button
            ref={(el) => { triggers.current[index] = el; }}
            type="button"
            className="nav-menu-trigger"
            aria-expanded={open === index}
            aria-haspopup="true"
            onClick={() => setOpen(open === index ? null : index)}
          >
            {item.label}
            <Icon name="chevron-down" />
          </button>
        </div>
      ))}
      <Floating
        open={open !== null}
        anchorEl={open !== null ? triggers.current[open] : null}
        panelRef={panelRef}
        className="nav-menu-panel"
        onMouseEnter={() => { if (timer.current) window.clearTimeout(timer.current); }}
        onMouseLeave={leave}
      >
        {open !== null ? items[open].panel : null}
      </Floating>
    </nav>
  );
}
