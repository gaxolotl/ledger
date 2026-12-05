import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  pressed?: boolean;
  icon?: string;
  removable?: boolean;
  onRemove?: () => void;
  children: ReactNode;
}

/** A filter chip. Pressed chips fill with the foreground, the rest stay quiet. */
export function Chip({ pressed = false, icon, removable, onRemove, className, children, ...rest }: ChipProps) {
  return (
    <button type="button" className={cn("chip", className)} aria-pressed={pressed} {...rest}>
      {icon ? <Icon name={icon} /> : null}
      <span>{children}</span>
      {removable ? (
        <span
          className="chip-remove"
          role="button"
          tabIndex={0}
          aria-label={"Remove " + String(children)}
          onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); onRemove && onRemove(); } }}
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
