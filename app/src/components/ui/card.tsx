import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export interface CardProps {
  title?: ReactNode;
  icon?: string;
  action?: ReactNode;
  note?: ReactNode;
  flush?: boolean;
  sunken?: boolean;
  interactive?: boolean;
  tone?: "plain" | "accent";
  pad?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** The panel every demo sits in: a title row, optional note, and a body. */
export function Card({ title, icon, action, note, flush, sunken, interactive, tone = "plain", pad = "md", className, style, children }: CardProps) {
  return (
    <div
      className={cn(
        "tile",
        flush && "tile--flush",
        sunken && "tile--sunken",
        interactive && "tile--interactive",
        tone === "accent" && "tile--accent",
        pad === "sm" && "tile--pad-sm",
        pad === "lg" && "tile--pad-lg",
        className,
      )}
      style={style}
    >
      {title || action || (flush && note) ? (
        <div className={cn("spread", flush && "tile-head")} style={{ marginBottom: flush ? 0 : 12 }}>
          {flush ? (
            <div className="tile-head-copy">
              {title ? (
                <span className="tile-title">
                  {icon ? <Icon name={icon} /> : null}
                  {title}
                </span>
              ) : null}
              {note ? <p className="tile-note">{note}</p> : null}
            </div>
          ) : (
            title ? (
              <span className="tile-title">
                {icon ? <Icon name={icon} /> : null}
                {title}
              </span>
            ) : null
          )}
          {action}
        </div>
      ) : null}
      {note && !flush ? <p className="tile-note" style={{ marginTop: -4, marginBottom: 12 }}>{note}</p> : null}
      <div className={cn(flush && "tile-body")}>{children}</div>
    </div>
  );
}
