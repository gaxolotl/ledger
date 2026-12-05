import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { highlight as lex, type Lang } from "../lib/highlight";
import { Icon } from "./ui/icon";

export type { Lang };

/** React children to their source text, so a block can be written as JSX and still be lexed. */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in (node as { props?: { children?: ReactNode } })) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

const STORE = "ledger-code-plain";

/**
 * A snippet with a copy button and a syntax toggle. The answer lives in the
 * button: the behaviour layer flips the glyph to a check and the hint to
 * "Copied" for a moment, so the receipt is where the click happened.
 * Highlighting is ours (a small lexer, no dependency), and either form keeps
 * the exact same text for the clipboard.
 */
export default function CodeBlock({
  children,
  label,
  code,
  lang = "tsx",
  highlight = true,
  bar = true,
}: {
  children?: ReactNode;
  label?: string;
  code?: string;
  lang?: Lang;
  highlight?: boolean;
  /** A bare block keeps the copy button in the corner and drops the label bar. */
  bar?: boolean;
}) {
  const source = useMemo(() => code ?? textOf(children), [code, children]);
  const [plain, setPlain] = useState(() => {
    if (typeof localStorage === "undefined") return false;
    return localStorage.getItem(STORE) === "1";
  });
  const html = useMemo(() => (plain ? source.replace(/&/g, "&amp;").replace(/</g, "&lt;") : lex(source, lang)), [source, lang, plain]);

  const copyButton = (
    <button
      type="button"
      className="btn btn--icon btn--sm code-copy"
      data-variant="ghost"
      aria-label={label ? "Copy " + label : "Copy code"}
      data-tooltip={label ? "Copy " + label : "Copy code"}
    >
      <Icon name="copy" />
    </button>
  );

  if (!bar) {
    return (
      <div className={cn("code-block", "is-bare", plain && "is-plain")}>
        {copyButton}
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    );
  }

  return (
    <div className={cn("code-block", plain && "is-plain")}>
      <div className="code-bar">
        <span className="code-label">{label ?? lang.toUpperCase()}</span>
        <div className="code-tools">
          {highlight ? (
            <button
              type="button"
              className="btn btn--icon btn--sm code-syntax"
              data-variant="ghost"
              aria-pressed={!plain}
              aria-label={plain ? "Turn syntax highlighting on" : "Turn syntax highlighting off"}
              data-tooltip={plain ? "Highlight syntax" : "Plain text"}
              onClick={() => {
                const next = !plain;
                setPlain(next);
                try { localStorage.setItem(STORE, next ? "1" : "0"); } catch { /* private mode */ }
              }}
            >
              <Icon name="braces" />
            </button>
          ) : null}
          {copyButton}
        </div>
      </div>
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}