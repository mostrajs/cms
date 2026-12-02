import { FORMAT_BITS, MAX_DEPTH } from "../../constants/format-bits"

/** The message of a value that is not a document at all. */
export const NOT_A_DOCUMENT_MESSAGE = "This value is not a rich text document"

/** The message of a node deeper than a document may nest, which a renderer would drop. */
export const DEPTH_MESSAGE = `Move this element up: rich text nests at most ${MAX_DEPTH} levels`

/** The node types that sit inside a line of text. */
export const INLINE_TYPES = ["text", "linebreak", "link", "autolink"]

/**
 * Per node type, the types it may hold; a type missing here holds nothing. A type neither plain nor
 * registered by a feature is refused wherever it sits.
 */
export const CHILD_TYPES: Record<string, string[]> = {
  root: ["paragraph", "heading", "quote", "list"],
  paragraph: INLINE_TYPES,
  heading: INLINE_TYPES,
  quote: INLINE_TYPES,
  list: ["listitem"],
  listitem: [...INLINE_TYPES, "list"],
  link: ["text", "linebreak"],
  autolink: ["text", "linebreak"],
}

/** The node types every field takes, which no feature registers. */
export const PLAIN_TYPES = ["paragraph", "text", "linebreak"]

/** Per node type features register, the message of a node of it no feature owns. */
export const UNOWNED_NODE_MESSAGES: Record<string, string> = {
  list: "Use a bulleted or a numbered list",
}

/** Each text format by its bit, with the word a message names it by. */
export const FORMAT_NAMES: [number, string][] = [
  [FORMAT_BITS.bold, "bold"],
  [FORMAT_BITS.italic, "italic"],
  [FORMAT_BITS.strikethrough, "strikethrough"],
  [FORMAT_BITS.underline, "underline"],
  [FORMAT_BITS.code, "inline code"],
  [FORMAT_BITS.subscript, "subscript"],
  [FORMAT_BITS.superscript, "superscript"],
  [FORMAT_BITS.highlight, "highlight"],
  [FORMAT_BITS.lowercase, "lowercase"],
  [FORMAT_BITS.uppercase, "uppercase"],
  [FORMAT_BITS.capitalize, "capitalize"],
]
