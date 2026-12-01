import { LOG_PREFIX } from "../../message/log-prefix"
import { isSafeLinkUrl } from "../../sanitize/is-safe-link-url"
import { validateUrl } from "../../sanitize/validate-url"
import { RICH_TEXT_HEADINGS } from "../features/heading-feature"
import { NUMBER_LIST_TYPE } from "../features/ordered-list-feature"
import { RICH_TEXT_FEATURE_DEFINITIONS } from "../features/rich-text-feature-definitions"
import { BULLET_LIST_TYPE } from "../features/unordered-list-feature"
import { parseRichText } from "../parse-rich-text"
import type { RichTextNode } from "../types"
import type {
  RenderElementNode,
  RenderKey,
  RenderNode,
  RichTextRenderOptions,
} from "./types"

/** How deep a node may sit under the root before it is dropped, so stored JSON cannot overflow the stack. */
const MAX_DEPTH = 64

/** The depth limit as a reason to report, apart from every node type, which is text. */
const DEPTH_REASON = Symbol("depth")

/**
 * The marks of a text node's `format`, from the outside in: bold, italic, underline, strikethrough,
 * subscript or superscript, then inline code, whose `code` holds only text. The bits are the features'
 * own.
 */
const MARKS: { key: RenderKey; bit: number; tag: string }[] = [
  {
    key: "bold",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.bold.formatBit ?? 0,
    tag: "strong",
  },
  {
    key: "italic",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.italic.formatBit ?? 0,
    tag: "em",
  },
  {
    key: "underline",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.underline.formatBit ?? 0,
    tag: "u",
  },
  {
    key: "strikethrough",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.strikethrough.formatBit ?? 0,
    tag: "s",
  },
  {
    key: "subscript",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.subscript.formatBit ?? 0,
    tag: "sub",
  },
  {
    key: "superscript",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.superscript.formatBit ?? 0,
    tag: "sup",
  },
  {
    key: "inlineCode",
    bit: RICH_TEXT_FEATURE_DEFINITIONS.inlineCode.formatBit ?? 0,
    tag: "code",
  },
]

/**
 * The node types whose element does not depend on the node. A `Map`, as a stored type such as
 * `constructor` must never reach an object's prototype.
 */
const FIXED_ELEMENTS = new Map<string, { key: RenderKey; tag: string }>([
  ["paragraph", { key: "paragraph", tag: "p" }],
  ["quote", { key: "quote", tag: "blockquote" }],
  ["listitem", { key: "listitem", tag: "li" }],
])

/** The element of each list type the list features own. */
const LIST_TAGS = new Map([
  [BULLET_LIST_TYPE, "ul"],
  [NUMBER_LIST_TYPE, "ol"],
])

/** What one render carries down the tree. */
type BuildContext = {
  options: RichTextRenderOptions
  /** The reasons already reported, so each is reported once per render. */
  reported: Set<string | symbol>
}

/**
 * Tells whether a stored value is a node the tree can read: an object with a text `type`.
 *
 * @param value - The value.
 * @returns Whether it is a node.
 */
const isRenderableNode = (value: unknown): value is RichTextNode =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  typeof (value as RichTextNode).type === "string"

/**
 * Writes the warning of a reason, for a storefront's developer.
 *
 * @param reason - A node type, or the depth limit.
 * @returns The warning.
 */
const formatUnknownNodeWarning = (reason: string | symbol): string =>
  reason === DEPTH_REASON
    ? `${LOG_PREFIX} A rich text document nests deeper than ${MAX_DEPTH} levels. The nodes below that level are not rendered.`
    : `${LOG_PREFIX} A rich text node "${String(reason)}" is not one this renderer knows, or breaks the format's shape. Its children render without it. The storefront may hold an older @mostrajs/cms than the backend.`

/**
 * Reports a node once per reason and render: through the host's `onUnknownNode`, or `console.warn` when
 * the host gives none, and not at all when it gives `false`.
 *
 * @param node - The node.
 * @param reason - Its type, or the depth limit.
 * @param context - The render.
 */
const reportUnknownNode = (
  node: RichTextNode,
  reason: string | symbol,
  context: BuildContext
): void => {
  const { onUnknownNode } = context.options

  if (onUnknownNode === false || context.reported.has(reason)) {
    return
  }

  context.reported.add(reason)

  if (onUnknownNode) {
    onUnknownNode(node)
  } else {
    // The one side effect of ./shared: a storefront's developer learns of a node their renderer lacks.
    console.warn(formatUnknownNodeWarning(reason))
  }
}

/**
 * Builds an element of the tree.
 *
 * @param key - The key a host's component is found by.
 * @param tag - The default element.
 * @param attributes - Its DOM attributes.
 * @param children - Its children.
 * @param node - The stored node.
 * @returns The element.
 */
const buildElement = (
  key: RenderKey,
  tag: string,
  attributes: Record<string, string>,
  children: RenderNode[],
  node: RichTextNode
): RenderElementNode => ({
  kind: "element",
  key,
  tag,
  attributes,
  children,
  node,
})

/**
 * Builds a node the renderer cannot render as stored, with its children, and reports it.
 *
 * @param node - The node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns The node as unknown.
 */
const buildUnknownNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] => {
  reportUnknownNode(node, node.type, context)
  return [
    { kind: "unknown", node, children: buildChildNodes(node, context, depth) },
  ]
}

/**
 * Builds a text node: its text, wrapped in its marks. An empty text renders nothing.
 *
 * @param node - The text node.
 * @returns The text, or nothing.
 */
const buildTextNodes = (node: RichTextNode): RenderNode[] => {
  const text = typeof node.text === "string" ? node.text : ""

  if (!text) {
    return []
  }

  const format = typeof node.format === "number" ? node.format : 0

  // From the last mark to the first, so the first mark of MARKS ends up outside.
  return [
    MARKS.reduceRight<RenderNode>(
      (inner, mark) =>
        format & mark.bit
          ? buildElement(mark.key, mark.tag, {}, [inner], node)
          : inner,
      { kind: "text", text }
    ),
  ]
}

/**
 * Builds a line break, which holds nothing. One that holds children breaks the format's shape, so it
 * renders as unknown, with its children, rather than as a `br` that cannot hold them.
 *
 * @param node - The line break node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns The line break, or the node as unknown.
 */
const buildLinebreakNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] =>
  Array.isArray(node.children) && node.children.length
    ? buildUnknownNodes(node, context, depth)
    : [buildElement("linebreak", "br", {}, [], node)]

/**
 * Builds a link: an `a` when its URL is safe, and allowed by the host's `linkPolicy` when it gives one;
 * its children alone otherwise. A link opens in a new tab only with `target` `_blank`, with a `rel` of
 * the renderer's own.
 *
 * @param node - The link or autolink node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns The link, or its children.
 */
const buildLinkNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] => {
  const children = buildChildNodes(node, context, depth)
  const url = typeof node.url === "string" ? node.url : ""
  const { linkPolicy } = context.options

  if (
    !isSafeLinkUrl(url) ||
    (linkPolicy && validateUrl(url, linkPolicy) !== true)
  ) {
    return children
  }

  return [
    buildElement(
      "link",
      "a",
      {
        href: url,
        ...(node.target === "_blank"
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {}),
        ...(typeof node.title === "string" && node.title
          ? { title: node.title }
          : {}),
      },
      children,
      node
    ),
  ]
}

/**
 * Builds a heading, whose element is its stored `tag` when HTML has that level.
 *
 * @param node - The heading node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns The heading, or the node as unknown.
 */
const buildHeadingNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] =>
  typeof node.tag === "string" &&
  (RICH_TEXT_HEADINGS as string[]).includes(node.tag)
    ? [
        buildElement(
          "heading",
          node.tag,
          {},
          buildChildNodes(node, context, depth),
          node
        ),
      ]
    : buildUnknownNodes(node, context, depth)

/**
 * Builds a list, `ul` or `ol` by its `listType`; a numbered list starting past 1 keeps its `start`.
 *
 * @param node - The list node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns The list, or the node as unknown.
 */
const buildListNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] => {
  const tag =
    typeof node.listType === "string" ? LIST_TAGS.get(node.listType) : undefined

  if (!tag) {
    return buildUnknownNodes(node, context, depth)
  }

  const start = node.start
  const attributes: Record<string, string> =
    tag === "ol" &&
    typeof start === "number" &&
    Number.isInteger(start) &&
    start > 1
      ? { start: String(start) }
      : {}

  return [
    buildElement(
      "list",
      tag,
      attributes,
      buildChildNodes(node, context, depth),
      node
    ),
  ]
}

/**
 * Builds the render nodes of one stored value, by its type. A value that is no node renders nothing,
 * and a node past `MAX_DEPTH` is dropped and reported.
 *
 * @param value - The stored value.
 * @param context - The render.
 * @param depth - Its depth under the root, from 1.
 * @returns Its render nodes.
 */
const buildNodes = (
  value: unknown,
  context: BuildContext,
  depth: number
): RenderNode[] => {
  if (!isRenderableNode(value)) {
    return []
  }

  if (depth > MAX_DEPTH) {
    reportUnknownNode(value, DEPTH_REASON, context)
    return []
  }

  switch (value.type) {
    case "text":
      return buildTextNodes(value)
    case "heading":
      return buildHeadingNodes(value, context, depth)
    case "list":
      return buildListNodes(value, context, depth)
    case "linebreak":
      return buildLinebreakNodes(value, context, depth)
    case "link":
    case "autolink":
      return buildLinkNodes(value, context, depth)
  }

  const fixed = FIXED_ELEMENTS.get(value.type)

  return fixed
    ? [
        buildElement(
          fixed.key,
          fixed.tag,
          {},
          buildChildNodes(value, context, depth),
          value
        ),
      ]
    : buildUnknownNodes(value, context, depth)
}

/**
 * Builds the render nodes of a node's children, one level deeper.
 *
 * @param node - The node.
 * @param context - The render.
 * @param depth - The node's depth under the root.
 * @returns Its children's render nodes, in order.
 */
const buildChildNodes = (
  node: RichTextNode,
  context: BuildContext,
  depth: number
): RenderNode[] =>
  Array.isArray(node.children)
    ? node.children.flatMap((child) => buildNodes(child, context, depth + 1))
    : []

/**
 * Turns a stored rich text value into the render tree every adapter maps one to one: each tag and
 * attribute decided by the format's node table, each link made safe, and each node the renderer does not
 * know kept as `unknown` with its children, so no text is lost. Texts and attributes stay raw for the
 * adapter to escape.
 *
 * @param value - The value as stored: the Store API's object, or the column's text, which
 * `parseRichText` reads.
 * @param options - The host's link policy and its report of unknown nodes.
 * @returns The nodes under the document's root, empty for an empty or unreadable value.
 */
export const buildRichTextRenderTree = (
  value: unknown,
  options: RichTextRenderOptions = {}
): RenderNode[] => {
  const document = parseRichText(value)

  if (!document) {
    return []
  }

  return buildChildNodes(document.root, { options, reported: new Set() }, 0)
}
