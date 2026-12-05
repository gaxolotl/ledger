import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface SectionProps {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** A page chapter. The id is the anchor the sidebar spy and the router use. */
export function Section({
  id,
  title,
  description,
  action,
  className,
  children,
}: SectionProps) {
  return (
    <section className={cn("section", className)} id={id}>
      {title ? (
        <div className="section-head">
          <div>
            <h2>{title}</h2>
          </div>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
