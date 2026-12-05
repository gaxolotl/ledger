import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  hintTone?: "danger" | "success";
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label + control + hint. The label is real, so clicking it focuses the input. */
export function Field({ label, htmlFor, hint, hintTone, required, className, children }: FieldProps) {
  return (
    <div className={cn("field", className)}>
      {label ? (
        <label htmlFor={htmlFor}>
          {label}
          {required ? <span className="field-req" aria-hidden="true">*</span> : null}
        </label>
      ) : null}
      {children}
      {hint ? <span className="field-hint" data-tone={hintTone}>{hint}</span> : null}
    </div>
  );
}

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  icon?: string;
  invalid?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  size?: InputSize;
}

/** A text input in the house frame: icon, focus ring, invalid state. */
export function Input({ icon, invalid, prefix, suffix, size = "md", className, ...rest }: InputProps) {
  return (
    <div className={cn("input", className)} data-invalid={invalid ? "true" : undefined} data-size={size === "md" ? undefined : size}>
      {icon ? <Icon name={icon} /> : null}
      {prefix ? <span className="input-addon">{prefix}</span> : null}
      <input {...rest} aria-invalid={invalid || undefined} />
      {suffix}
    </div>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Textarea({ invalid, className, ...rest }: TextareaProps) {
  return (
    <div className={cn("input input--textarea", className)} data-invalid={invalid ? "true" : undefined}>
      <textarea {...rest} aria-invalid={invalid || undefined} />
    </div>
  );
}
