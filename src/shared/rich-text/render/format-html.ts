import { escapeHtml } from "../../sanitize/escape-html"
import { buildRichTextRenderTree } from "./build-rich-text-render-tree"
import type {
  HtmlComponentProps,
  HtmlComponents,
  RenderNode,
  RichTextHtmlOptions,
} from "./types"

/** The elements of the format that hold no content and take no closing tag. */
const VOID_TAGS = new Set(["br"])

/**
 * Writes an element of the tree as the plugin's default HTML: its tag, its attributes escaped and
 * quoted, and its rendered children. The tag and the attribute names come from the render tree, never
 * from stored data.
 *
 * @param props - The element's tag, attributes and rendered children.
 * @returns The element's HTML.
 */
const formatHtmlElement = ({
  tag,
  attributes,
  children,
}: Pick<HtmlComponentProps, "tag" | "attributes" | "children">): string => {
  const written = Object.entries(attributes)
    .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
    .join("")

  return VOID_TAGS.has(tag)
    ? `<${tag}${written}>`
    : `<${tag}${written}>${children}</${tag}>`
}

/**
 * Writes nodes of the render tree as HTML, in order.
 *
 * @param nodes - The nodes.
 * @param components - The host's components, if any.
 * @returns Their HTML.
 */
const formatNodesHtml = (
  nodes: RenderNode[],
  components: HtmlComponents | undefined
): string =>
  nodes
    .map((renderNode) => {
      if (renderNode.kind === "text") {
        return escapeHtml(renderNode.text)
      }

      const children = formatNodesHtml(renderNode.children, components)

      if (renderNode.kind === "unknown") {
        return children
      }

      const { key, tag, attributes, node } = renderNode
      const component = components?.[key]

      return component
        ? component({ tag, attributes, children, node })
        : formatHtmlElement({ tag, attributes, children })
    })
    .join("")

/**
 * Turns a stored rich text value into HTML, for a storefront in any framework: every text and attribute
 * escaped, every link made safe, each element written as the host's component for its key returns it or
 * as the plugin's default, and a node the renderer does not know written as its children.
 *
 * @param value - The value as stored: the Store API's object, or the column's text.
 * @param options - The host's components, its link policy and its report of unknown nodes.
 * @returns The HTML, empty for an empty or unreadable value.
 */
export const formatHtml = (
  value: unknown,
  options: RichTextHtmlOptions = {}
): string =>
  formatNodesHtml(buildRichTextRenderTree(value, options), options.components)
