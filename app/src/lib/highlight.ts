/** A tiny, dependency-free lexer for the code blocks on this site.
 *  It never parses formally: it walks the text once and wraps tokens in spans,
 *  escaping everything it does not claim, so the output is always valid HTML. */

export type Lang = "tsx" | "jsx" | "ts" | "js" | "css" | "html" | "bash" | "json" | "text";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const span = (kind: string, text: string) => `<span class="tok-${kind}">${esc(text)}</span>`;

const KEYWORDS = new Set([
  "import", "from", "export", "default", "const", "let", "var", "function", "return", "if", "else",
  "for", "while", "new", "class", "extends", "interface", "type", "as", "await", "async", "try",
  "catch", "finally", "throw", "of", "in", "typeof", "instanceof", "void", "delete", "yield",
  "switch", "case", "break", "continue", "do", "this", "super", "enum", "implements", "readonly",
  "public", "private", "protected", "static", "satisfies", "keyof", "infer", "declare", "namespace",
]);
const LITERALS = new Set(["true", "false", "null", "undefined", "NaN"]);

function scanCode(code: string): string {
  let out = "";
  let i = 0;
  let inTag = false;
  while (i < code.length) {
    const rest = code.slice(i);
    let m = /^(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)/.exec(rest);
    if (m) { out += span("comment", m[0]); i += m[0].length; continue; }
    m = /^("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/.exec(rest);
    if (m) { out += span("string", m[0]); i += m[0].length; continue; }
    m = /^(<\/?)([A-Za-z][\w.:-]*)/.exec(rest);
    if (m) { out += span("punct", m[1]) + span("tag", m[2]); i += m[0].length; inTag = true; continue; }
    m = /^(\/?>)/.exec(rest);
    if (m) { out += span("punct", m[0]); i += m[0].length; inTag = false; continue; }
    m = /^(\d[\d_]*(?:\.\d+)?(?:[a-z%]+)?)/i.exec(rest);
    if (m) { out += span("number", m[0]); i += m[0].length; continue; }
    m = /^([A-Za-z_$][\w$-]*)/.exec(rest);
    if (m) {
      const word = m[0];
      const after = code.slice(i + word.length);
      let kind = "";
      if (inTag && /^\s*=/.test(after)) kind = "attr";
      else if (KEYWORDS.has(word)) kind = "keyword";
      else if (LITERALS.has(word)) kind = "lit";
      else if (/^\s*\(/.test(after)) kind = "fn";
      else if (/^[A-Z]/.test(word)) kind = "tag";
      out += kind ? span(kind, word) : esc(word);
      i += word.length; continue;
    }
    m = /^[{}()[\].,;:=+\-*/<>!&|?%^~]+/.exec(rest);
    if (m) { out += span("punct", m[0]); i += m[0].length; continue; }
    m = /^\s+/.exec(rest);
    if (m) { out += m[0]; i += m[0].length; continue; }
    out += esc(code[i]);
    i += 1;
  }
  return out;
}

function scanCss(code: string): string {
  let out = "";
  let i = 0;
  while (i < code.length) {
    const rest = code.slice(i);
    let m = /^(\/\*[\s\S]*?\*\/)/.exec(rest);
    if (m) { out += span("comment", m[0]); i += m[0].length; continue; }
    m = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/.exec(rest);
    if (m) { out += span("string", m[0]); i += m[0].length; continue; }
    m = /^(@[\w-]+)/.exec(rest);
    if (m) { out += span("keyword", m[0]); i += m[0].length; continue; }
    m = /^(#[0-9a-fA-F]{3,8}\b)/.exec(rest);
    if (m) { out += span("number", m[0]); i += m[0].length; continue; }
    m = /^(-?-?[A-Za-z][\w-]*)(\s*:)/.exec(rest);
    if (m) { out += span("attr", m[1]) + span("punct", m[2]); i += m[0].length; continue; }
    m = /^(-?\d[\d.]*(?:[a-z%]+)?)/i.exec(rest);
    if (m) { out += span("number", m[0]); i += m[0].length; continue; }
    m = /^([.#][\w-]+)/.exec(rest);
    if (m) { out += span("tag", m[0]); i += m[0].length; continue; }
    m = /^([A-Za-z][\w-]*)/.exec(rest);
    if (m) { out += esc(m[0]); i += m[0].length; continue; }
    m = /^[{};:,()+>~]/ .exec(rest);
    if (m) { out += span("punct", m[0]); i += m[0].length; continue; }
    m = /^\s+/.exec(rest);
    if (m) { out += m[0]; i += m[0].length; continue; }
    out += esc(code[i]);
    i += 1;
  }
  return out;
}

function scanBash(code: string): string {
  let out = "";
  let i = 0;
  while (i < code.length) {
    const rest = code.slice(i);
    let m = /^(#[^\n]*)/.exec(rest);
    if (m) { out += span("comment", m[0]); i += m[0].length; continue; }
    m = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/.exec(rest);
    if (m) { out += span("string", m[0]); i += m[0].length; continue; }
    m = /^(--?[A-Za-z][\w-]*)/.exec(rest);
    if (m) { out += span("attr", m[0]); i += m[0].length; continue; }
    m = /^(\$\{?[A-Za-z_]\w*\}?)/.exec(rest);
    if (m) { out += span("lit", m[0]); i += m[0].length; continue; }
    m = /^([a-z][\w-]*)/.exec(rest);
    if (m) { out += span("fn", m[0]); i += m[0].length; continue; }
    m = /^(\d[\w.]*)/.exec(rest);
    if (m) { out += span("number", m[0]); i += m[0].length; continue; }
    m = /^\s+/.exec(rest);
    if (m) { out += m[0]; i += m[0].length; continue; }
    out += esc(code[i]);
    i += 1;
  }
  return out;
}

/** Highlight one snippet. Unknown languages fall back to a single plain run. */
export function highlight(code: string, lang: Lang = "tsx"): string {
  if (lang === "text") return esc(code);
  if (lang === "css") return scanCss(code);
  if (lang === "bash") return scanBash(code);
  return scanCode(code);
}

export const plain = esc;