import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./icon";

export type Tone = "info" | "success" | "warning" | "danger";

const TONE_ICON: Record<Tone, string> = { info: "info", success: "circle-check", warning: "triangle-alert", danger: "circle-alert" };

/** A quiet banner: one icon, one sentence, an optional way out. */
export function Alert({ tone = "info", title, icon, children, onDismiss, className }: {
  tone?: Tone; title?: ReactNode; icon?: string; children?: ReactNode;
  onDismiss?: () => void; className?: string;
}) {
  const [leaving, setLeaving] = useState(false);
  const dismiss = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => onDismiss?.(), 170);
  };
  return (
    <div className={cn("alert", leaving && "is-leaving", className)} data-tone={tone} role={tone === "danger" ? "alert" : "status"}>
      <span className="alert-icon"><Icon name={icon || TONE_ICON[tone]} /></span>
      <div className="alert-body">
        {title ? <strong>{title}</strong> : null}
        {children ? <span>{children}</span> : null}
      </div>
      {onDismiss ? (
        <button type="button" className="alert-close" aria-label="Dismiss" data-tooltip="Dismiss" onClick={dismiss}>
          <Icon name="x" />
        </button>
      ) : null}
    </div>
  );
}

/** The loading receipt: a ring that turns, sized by the button it sits in. */
export function Spinner({ size = "md", label = "Loading" }: { size?: "sm" | "md" | "lg"; label?: string }) {
  return <span className="spinner" data-size={size} role="status" aria-label={label} />;
}

/** A hairline. Horizontal by default, vertical on request, optionally labelled. */
export function Separator({ orientation = "horizontal", label }: { orientation?: "horizontal" | "vertical"; label?: ReactNode }) {
  if (orientation === "vertical") return <span className="separator separator--v" role="separator" aria-orientation="vertical" />;
  if (label) {
    return (
      <div className="separator separator--label" role="separator">
        <span>{label}</span>
      </div>
    );
  }
  return <div className="separator" role="separator" />;
}

/** Keeps a media box at a fixed shape while it fills the column. */
export function AspectRatio({ ratio = 16 / 9, className, children }: { ratio?: number; className?: string; children: ReactNode }) {
  return <div className={cn("ratio", className)} style={{ aspectRatio: String(ratio) }}>{children}</div>;
}

/** A row primitive: icon, title, description, trailing actions. */
export function Item({ icon, title, description, meta, actions, active, onClick }: {
  icon?: string; title: ReactNode; description?: ReactNode; meta?: ReactNode;
  actions?: ReactNode; active?: boolean; onClick?: () => void;
}) {
  const body = (
    <>
      {icon ? <span className="item-icon"><Icon name={icon} /></span> : null}
      <span className="item-text">
        <strong>{title}</strong>
        {description ? <span>{description}</span> : null}
      </span>
      {meta ? <span className="item-meta">{meta}</span> : null}
      {actions ? <span className="item-actions">{actions}</span> : null}
    </>
  );
  return onClick
    ? <button type="button" className="item" data-active={active ? "true" : undefined} onClick={onClick}>{body}</button>
    : <div className="item" data-active={active ? "true" : undefined}>{body}</div>;
}

/** One button that stays down: a pressed state, not a selection set. */
export function Toggle({ pressed = false, onChange, icon, children, disabled, className }: {
  pressed?: boolean; onChange?: (next: boolean) => void; icon?: string; children?: ReactNode;
  disabled?: boolean; className?: string;
}) {
  return (
    <button
      type="button"
      className={cn("toggle", className)}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={() => onChange?.(!pressed)}
    >
      {icon ? <Icon name={icon} /> : null}
      {children}
    </button>
  );
}

/** A row of independent toggles: icon buttons, or outlined pills with a label. */
export function ToggleGroup({ options, value, onChange, label, icon, className }: {
  options: { value: string; label?: string; icon?: string }[];
  value?: string; onChange?: (next: string) => void; label?: string; icon?: boolean; className?: string;
}) {
  return (
    <div className={cn("toggle-group", icon && "toggle-group--icon", className)} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="toggle"
          aria-pressed={value === option.value}
          aria-label={option.label || option.value}
          data-tooltip={icon && option.label ? option.label : undefined}
          onClick={() => onChange?.(option.value)}
        >
          {option.icon ? <Icon name={option.icon} /> : null}
          {!icon && option.label ? option.label : null}
        </button>
      ))}
    </div>
  );
}

/** A field with addons welded to its edges, so they share one frame and one focus ring. */
export function InputGroup({ prefix, suffix, children, className }: {
  prefix?: ReactNode; suffix?: ReactNode; children: ReactNode; className?: string;
}) {
  return (
    <div className={cn("input-group", className)}>
      {prefix ? <span className="input-addon">{prefix}</span> : null}
      {children}
      {suffix ? <span className="input-addon">{suffix}</span> : null}
    </div>
  );
}

/** Six boxes, one code. Typing advances, Backspace clears and retreats, a paste fills the row. */
export function InputOtp({ length = 6, onComplete, state = "idle", className }: {
  length?: number;
  onComplete?: (code: string) => void;
  /** Drive the cell treatment from the verification result you get back. */
  state?: "idle" | "error" | "success";
  className?: string;
}) {
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length }, () => ""));
  const [active, setActive] = useState(0);
  const [stagger, setStagger] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const staggerTimer = useRef<number | null>(null);

  useEffect(() => () => { if (staggerTimer.current) window.clearTimeout(staggerTimer.current); }, []);

  const focusAt = (index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index));
    refs.current[clamped]?.focus();
    setActive(clamped);
  };

  const commit = (next: string[]) => {
    setDigits(next);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const type = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = digits.slice();
    next[index] = digit;
    commit(next);
    if (digit && index < length - 1) focusAt(index + 1);
  };

  const clear = (index: number) => {
    if (digits[index]) {
      const next = digits.slice();
      next[index] = "";
      setDigits(next);
      return;
    }
    if (index === 0) return;
    const next = digits.slice();
    next[index - 1] = "";
    setDigits(next);
    focusAt(index - 1);
  };

  const paste = (text: string) => {
    const pasted = text.replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    setStagger(true);
    if (staggerTimer.current) window.clearTimeout(staggerTimer.current);
    staggerTimer.current = window.setTimeout(() => setStagger(false), 26 * length + 260);
    commit(Array.from({ length }, (_, i) => pasted[i] ?? ""));
    focusAt(Math.min(pasted.length, length - 1));
  };

  const complete = digits.every(Boolean);
  return (
    <div className={cn("otp", className)} role="group" aria-label="One-time code"
      data-state={state} data-complete={complete ? "true" : undefined}>
      {digits.map((digit, index) => (
        <span key={index} className="otp-slot" data-active={active === index ? "true" : undefined}>
          <input
            ref={(node) => { refs.current[index] = node; }}
            className="otp-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            aria-label={"Digit " + (index + 1)}
            onChange={(event) => type(index, event.target.value)}
            onFocus={(event) => { setActive(index); event.target.select(); }}
            onBlur={() => setActive((current) => (current === index ? -1 : current))}
            onKeyDown={(event) => {
              if (event.key === "Backspace") { event.preventDefault(); clear(index); }
              if (event.key === "ArrowLeft") { event.preventDefault(); focusAt(index - 1); }
              if (event.key === "ArrowRight") { event.preventDefault(); focusAt(index + 1); }
            }}
            onPaste={(event) => { event.preventDefault(); paste(event.clipboardData.getData("text")); }}
          />
          {digit ? (
            <span key={digit} aria-hidden="true" className="otp-digit"
              style={stagger ? { animationDelay: index * 26 + "ms" } : undefined}>{digit}</span>
          ) : active === index ? (
            <span className="otp-caret" aria-hidden="true" />
          ) : null}
        </span>
      ))}
    </div>
  );
}

/** Buttons that read as one control: shared edges, one radius on each end. */
export function ButtonGroup({ children, label }: { children: ReactNode; label?: string }) {
  return <div className="btn-group" role="group" aria-label={label}>{children}</div>;
}

/** Closes an inline panel when the pointer lands outside it. */
export function useOutside<T extends HTMLElement>(active: boolean, close: () => void, ignore?: { current: Element | null }) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    if (!active) return;
    const inside = (node: Node) => (ref.current ? ref.current.contains(node) : false) || (ignore?.current ? ignore.current.contains(node) : false);
    const onPointer = (event: PointerEvent) => {
      if (!inside(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [active, close]);
  return ref;
}