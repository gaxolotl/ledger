import type { CSSProperties } from "react";
import { cn } from "../../lib/cn";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "away" | "offline";

export interface AvatarProps {
  initials: string;
  tone?: 1 | 2 | 3 | 4 | 5;
  size?: AvatarSize;
  status?: AvatarStatus;
  shape?: "circle" | "square";
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/** Initials-only avatar. Five warm tones keep a group readable without photos,
 *  and an optional status dot hangs off the corner when someone is around. */
export function Avatar({ initials, tone = 1, size = "md", status, shape = "circle", title, className, style }: AvatarProps) {
  return (
    <span
      className={cn("avatar", size === "sm" && "avatar--sm", size === "lg" && "avatar--lg", size === "xl" && "avatar--xl", className)}
      data-tone={tone}
      data-status={status}
      data-shape={shape === "square" ? "square" : undefined}
      title={title || initials}
      style={style}
    >
      <span>{initials}</span>
    </span>
  );
}

export function AvatarGroup({ children }: { children: React.ReactNode }) {
  return <span className="avatar-group">{children}</span>;
}
