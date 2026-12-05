import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

/** One key cap. A command-style key is a lucide glyph, never a text character. */
export function Kbd({ children, className, icon }: { children?: ReactNode; className?: string; icon?: string }) {
  return (
    <span className={cn("kbd", className)}>
      {icon ? <Icon name={icon} /> : null}
      {children ? <span className="kbd-key">{children}</span> : null}
    </span>
  );
}

export function KbdGroup({ children }: { children: ReactNode }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{children}</span>;
}
