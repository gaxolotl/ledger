import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export type BadgeTone = "primary" | "success" | "warning" | "danger" | "outline";

export type BadgeSize = "sm" | "md" | "lg";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  icon?: string;
  dot?: boolean;
  children?: ReactNode;
}

/** A small status pill. Tones map to the semantic tokens, never to raw colour. */
export function Badge({ tone, size = "md", icon, dot, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cn("badge", className)} data-tone={tone} data-size={size === "md" ? undefined : size} {...rest}>
      {dot ? <span className="badge-dot" aria-hidden="true" /> : null}
      {icon ? <Icon name={icon} /> : null}
      {children}
    </span>
  );
}

export function BadgeRow({ children }: { children: ReactNode }) {
  return <span className="badge-row" style={{ display: "inline-flex", flexWrap: "wrap", gap: 6 }}>{children}</span>;
}
