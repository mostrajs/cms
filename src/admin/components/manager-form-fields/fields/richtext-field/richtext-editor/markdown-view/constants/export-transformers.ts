import {
  BOLD_ITALIC_STAR,
  BOLD_STAR,
  HEADING,
  INLINE_CODE,
  ITALIC_STAR,
  LINK,
  ORDERED_LIST,
  QUOTE,
  STRIKETHROUGH,
  type Transformer,
  UNORDERED_LIST,
} from "@lexical/markdown"

/**
 * What the Markdown view writes a document with: every node and format the editor loads that Markdown
 * can write, whatever the field allows. Something the field lacks is written too, and read back as its
 * Markdown text, so it stays in sight. Underline, subscript and superscript have no Markdown, so their
 * text is written without them.
 */
export const MARKDOWN_EXPORT_TRANSFORMERS: Transformer[] = [
  HEADING,
  QUOTE,
  UNORDERED_LIST,
  ORDERED_LIST,
  INLINE_CODE,
  BOLD_ITALIC_STAR,
  BOLD_STAR,
  ITALIC_STAR,
  STRIKETHROUGH,
  LINK,
]
