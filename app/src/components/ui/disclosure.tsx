import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

type AccordionState = { open: string[]; toggle: (id: string) => void };
const AccordionContext = createContext<AccordionState | null>(null);

/**
 * A stack of folds that shares one piece of state. The default is the classic
 * accordion — opening a row closes the one above it — and `multiple` opts into
 * keeping several open at once.
 */
export function Accordion({ children, multiple = false, defaultOpen, className }: {
  children: ReactNode; multiple?: boolean; defaultOpen?: string; className?: string;
}) {
  const [open, setOpen] = useState<string[]>(defaultOpen ? [defaultOpen] : []);
  const toggle = (id: string) => setOpen((list) => {
    if (list.includes(id)) return list.filter((item) => item !== id);
    return multiple ? [...list, id] : [id];
  });
  return (
    <AccordionContext.Provider value={{ open, toggle }}>
      <div className={cn("fold-group", className)} data-multiple={multiple ? "true" : undefined}>{children}</div>
    </AccordionContext.Provider>
  );
}

/** One section that opens: a button with aria-expanded and a region that folds. */
export function Collapsible({ title, children, defaultOpen = false, icon, note, className, value }: {
  title: ReactNode; children: ReactNode; defaultOpen?: boolean; icon?: string; note?: ReactNode;
  className?: string; value?: string;
}) {
  const auto = useId();
  const bodyId = useRef("fold-" + auto.replace(/:/g, "")).current;
  const group = useContext(AccordionContext);
  const [self, setSelf] = useState(defaultOpen);
  const open = group ? group.open.includes(value ?? auto) : self;
  const toggle = () => (group ? group.toggle(value ?? auto) : setSelf((current) => !current));
  return (
    <div className={cn("collapse", className)} data-open={open ? "true" : undefined}>
      <button type="button" className="collapse-trigger" aria-expanded={open} aria-controls={bodyId} onClick={toggle}>
        {icon ? <Icon name={icon} /> : null}
        <span className="collapse-title">
          <strong>{title}</strong>
          {note ? <span>{note}</span> : null}
        </span>
        <Icon name="chevron-down" className="collapse-chevron" />
      </button>
      <div className="collapse-body" id={bodyId} hidden={!open}>{children}</div>
    </div>
  );
}

/** A card on hover or focus, opened after a beat so it never flashes. */
export function HoverCard({ trigger, children, side = "bottom", className }: {
  trigger: ReactNode; children: ReactNode; side?: "bottom" | "top"; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const ref = useRef<HTMLSpanElement | null>(null);
  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), 180);
  };
  const hide = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 90);
  };
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <span className={cn("hover-root", className)} ref={ref} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {trigger}
      {open ? <span className="hover-panel" data-side={side} role="dialog">{children}</span> : null}
    </span>
  );
}