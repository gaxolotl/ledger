import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "danger-soft" | "link";
export type ButtonSize = "sm" | "md" | "lg" | "icon";
export type ButtonShape = "default" | "pill";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconRight?: string;
  block?: boolean;
  loading?: boolean;
  shape?: ButtonShape;
  children?: ReactNode;
}

function classes(size: ButtonSize, block: boolean, className?: string) {
  return cn(
    "btn",
    size === "sm" && "btn--sm",
    size === "lg" && "btn--lg",
    size === "icon" && "btn--icon",
    block && "btn--block",
    className,
  );
}

export function Button({ variant = "secondary", size = "md", icon, iconRight, block = false, loading, shape = "default", className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={classes(size, block, className)} data-variant={variant} data-shape={shape === "pill" ? "pill" : undefined} data-state={loading ? "loading" : undefined} {...rest}>
      {loading ? <Icon name="loader" /> : icon ? <Icon name={icon} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} /> : null}
    </button>
  );
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconRight?: string;
  block?: boolean;
  shape?: ButtonShape;
  to: string;
  children?: ReactNode;
}

export function ButtonLink({ variant = "secondary", size = "md", icon, iconRight, block = false, shape = "default", className, to, children, ...rest }: ButtonLinkProps) {
  return (
    <a href={"#" + to} className={classes(size, block, className)} data-variant={variant} data-shape={shape === "pill" ? "pill" : undefined} {...rest}>
      {icon ? <Icon name={icon} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} /> : null}
    </a>
  );
}

export function IconButton({
  label,
  icon,
  ...rest
}: Omit<ButtonProps, "children" | "icon"> & { label: string; icon: string }) {
  return <Button {...rest} size="icon" icon={icon} aria-label={label} data-tooltip={label} />;
}
