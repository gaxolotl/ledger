import type { ReactNode } from "react";
import { Icon } from "./icon";

export function EmptyState({ icon = "inbox", title, children }: { icon?: string; title: string; children?: ReactNode }) {
  return (
    <div className="empty-note">
      <Icon name={icon} />
      <strong>{title}</strong>
      {children ? <span>{children}</span> : null}
    </div>
  );
}
