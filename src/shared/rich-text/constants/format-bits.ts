/** The message of a node without a type, or with keys of the wrong kind. */
export const UNREADABLE_NODE_MESSAGE =
  "This rich text holds an element that cannot be read"

/**
 * How deep a node may sit under a document's root, the root's own children at 1. A save refuses a
 * deeper node and a renderer drops it, so stored JSON can never overflow the stack.
 */
export const MAX_DEPTH = 64

/**
 * Lexical's bit of each text format in a text node's `format`, by Lexical's name of the format
 * (`lexical` 0.53.0 `LexicalConstants.ts`). The format features take their bits from here.
 */
export const FORMAT_BITS = {
  bold: 1,
  italic: 2,
  strikethrough: 4,
  underline: 8,
  code: 16,
  subscript: 32,
  superscript: 64,
  highlight: 128,
  lowercase: 256,
  uppercase: 512,
  capitalize: 1024,
} as const
