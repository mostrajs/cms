import type { RichTextNode } from "../../types/feature"
import type { LinkPolicy } from "../../../sanitize/types/link-policy"

/** The key a host's component is found by: a node type of the format, or a text mark. */
export type RenderKey =
  | "paragraph"
  | "heading"
  | "quote"
  | "list"
  | "listitem"
  | "link"
  | "linebreak"
  | "bold"
  | "italic"
  | "underline"
  | "strikethrough"
  | "subscript"
  | "superscript"
  | "inlineCode"

/** A text of the document, raw: an adapter or the HTML writer escapes it. */
export type RenderTextNode = {
  kind: "text"
  text: string
}

/** A node of the format, decided and made safe, ready for an adapter to map to its element. */
export type RenderElementNode = {
  kind: "element"
  /** The key a host's component is found by. */
  key: RenderKey
  /** The HTML element the plugin renders by default, always one of the plugin's own. */
  tag: string
  /** DOM attributes only, raw: an adapter or the HTML writer escapes them. */
  attributes: Record<string, string>
  children: RenderNode[]
  /** The stored node, for a host's component that needs more; a mark's is its text node. */
  node: RichTextNode
}

/** A node the renderer does not know, or one that breaks the format's shape: its children render. */
export type RenderUnknownNode = {
  kind: "unknown"
  node: RichTextNode
  children: RenderNode[]
}

/** A node of the render tree, which every adapter maps one to one. */
export type RenderNode = RenderTextNode | RenderElementNode | RenderUnknownNode

/** How the render tree is built. */
export type RichTextRenderOptions = {
  /**
   * Narrows the links rendered beyond the safety floor every renderer applies: a link this policy
   * refuses renders its text only.
   */
  linkPolicy?: LinkPolicy
  /**
   * Called once per node type and render for a node the renderer does not know, one that breaks the
   * format's shape, or one nested too deep. `console.warn` when left out; `false` silences it.
   */
  onUnknownNode?: ((node: RichTextNode) => void) | false
}

/** What a host's HTML component gets for one element of the tree. */
export type HtmlComponentProps = {
  /** The element the plugin renders by default. */
  tag: string
  /** Raw: a component escapes each value it writes, with `escapeHtml`. */
  attributes: Record<string, string>
  /** The element's children, already rendered and escaped. */
  children: string
  /** The stored node. */
  node: RichTextNode
}

/** A host's HTML for the elements of one key: the markup it returns is written as it is. */
export type HtmlComponent = (props: HtmlComponentProps) => string

/** A host's HTML components, by the key of the elements each replaces. */
export type HtmlComponents = Partial<Record<RenderKey, HtmlComponent>>

/** How `formatHtml` builds the tree and writes it. */
export type RichTextHtmlOptions = RichTextRenderOptions & {
  /** The host's components; an element without one is written as the plugin's default. */
  components?: HtmlComponents
}
