import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  pressed?: boolean;
  icon?: string;
  removable?: boolean;
  onRemove?: () => void;
  children: ReactNode;
}

/* Chips present at first paint are already on screen; anything mounted later got added,
   and gets the entry animation. */
const BOOT_AT = typeof performance === "undefined" ? 0 : performance.now();

/** A filter chip. Pressed chips fill with the foreground, the rest stay quiet. */
export function Chip({ pressed = false, icon, removable, onRemove, className, children, ...rest }: ChipProps) {
  const [leaving, setLeaving] = useState(false);
  const [entering] = useState(() => typeof performance !== "undefined" && performance.now() - BOOT_AT > 400);
  const remove = () => {
    if (leaving || !onRemove) return;
    setLeaving(true);
    window.setTimeout(onRemove, 150);
  };
  return (
    <button type="button" className={cn("chip", leaving && "is-leaving", className)} aria-pressed={pressed}
      data-enter={entering && !leaving ? "true" : undefined} {...rest}>
      {icon ? <Icon name={icon} /> : null}
      <span>{children}</span>
      {removable ? (
        <span
          className="chip-remove"
          role="button"
          tabIndex={0}
          aria-label={"Remove " + String(children)}
          onClick={(e) => { e.stopPropagation(); remove(); }}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); remove(); } }}
        >
          <Icon name="x" />
        </span>
      ) : null}
    </button>
  );
}

export function ChipAdd({ children, ...rest }: ChipProps) {
  return (
    <button type="button" className="chip chip-add" {...rest}>
      <Icon name="plus" />
      <span>{children}</span>
    </button>
  );
}
