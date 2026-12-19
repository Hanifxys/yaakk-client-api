import { syntaxTree } from "@codemirror/language";
import type { SyntaxNode } from "@lezer/common";
import type { EditorView } from "@codemirror/view";
import { hoverTooltip } from "@codemirror/view";
import type { TwigCompletionOption } from "./completion";

/** The `Tag` syntax node containing `pos`, when the pointer is over a template tag. */
function tagRangeAt(view: EditorView, pos: number): { from: number; to: number } | null {
  let node: SyntaxNode | null = syntaxTree(view.state).resolveInner(pos, 1);
  while (node != null) {
    if (node.name === "Tag") return { from: node.from, to: node.to };
    node = node.parent;
  }
  return null;
}

/**
 * Hover preview for template tags.
 *
 * A tag renders as a compact pill, so the one thing left to want on demand is the value
 * behind it. The DOM `title` that used to carry this was the wrong tool: the browser delays
 * it, styles it itself, and wraps it to one cramped line, so a reader could never actually
 * read a value as long as a base URL. A real tooltip shows the name and the value, in full.
 *
 * Functions are left to their existing argument tooltip, which already reads better than a
 * name/value pair would.
 */
export function templateTagHover(options: TwigCompletionOption[]) {
  return hoverTooltip(
    (view, pos) => {
      const range = tagRangeAt(view, pos);
      if (range == null) return null;

      const rawTag = view.state.doc.sliceString(range.from, range.to);
      const inner = rawTag.replace(/^\$\{\[\s*/, "").replace(/\s*]}$/, "");
      const name = inner.match(/([\w.]+)[(]/)?.[1] ?? inner;

      const option =
        options.find(
          (o) => o.name === name || (o.type === "function" && o.aliases?.includes(name)),
        ) ?? null;

      if (option?.type === "function") return null;

      const value = option?.value == null || option.value === "" ? null : option.value;

      const dom = document.createElement("div");
      dom.className = "flex max-w-[28rem] flex-col gap-0.5";

      const $name = document.createElement("div");
      $name.className = "font-mono text-2xs text-text-subtlest";
      $name.textContent = name;
      dom.appendChild($name);

      const $value = document.createElement("div");
      if (value == null) {
        $value.className = "text-xs italic text-text-subtlest";
        $value.textContent = option == null ? "Not found" : "No value";
      } else {
        $value.className = "whitespace-pre-wrap break-all text-xs text-text";
        $value.textContent = value;
      }
      dom.appendChild($value);

      return {
        pos: range.from,
        end: range.to,
        above: true,
        create: () => ({ dom }),
      };
    },
    { hoverTime: 150 },
  );
}
