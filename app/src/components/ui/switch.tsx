import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "type"> {
  defaultChecked?: boolean;
  label: string;
}

/**
 * The switch is markup only: the behaviour layer owns aria-checked, so React
 * never rewrites the attribute it does not manage. Pass a label for a11y.
 */
export function Switch({ defaultChecked = false, label, className, ...rest }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      className={cn("switch", className)}
      aria-checked={defaultChecked}
      aria-label={label}
      {...rest}
    />
  );
}

export interface SwitchRowProps extends Omit<SwitchProps, "label" | "title" | "children"> {
  title: ReactNode;
  description?: ReactNode;
  label?: string;
}

export function SwitchRow({ title, description, label, ...rest }: SwitchRowProps) {
  return (
    <div className="switch-row">
      <span className="switch-row-text">
        {title}
        {description ? <small>{description}</small> : null}
      </span>
      <Switch label={label || (typeof title === "string" ? title : "Toggle")} {...rest} />
    </div>
  );
}
