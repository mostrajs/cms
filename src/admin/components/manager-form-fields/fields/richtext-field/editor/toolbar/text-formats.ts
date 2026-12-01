import type { TextFormat } from "../types"

/** The text formats, in the toolbar's order. */
export const TEXT_FORMATS: TextFormat[] = [
  {
    key: "bold",
    labelKey: "richText.bold",
    glyph: "B",
    glyphClassName: "font-semibold",
  },
  {
    key: "italic",
    labelKey: "richText.italic",
    glyph: "I",
    glyphClassName: "font-serif italic",
  },
  {
    key: "underline",
    labelKey: "richText.underline",
    glyph: "U",
    glyphClassName: "underline",
  },
  {
    key: "strikethrough",
    labelKey: "richText.strikethrough",
    glyph: "S",
    glyphClassName: "line-through",
  },
  {
    key: "inlineCode",
    labelKey: "richText.inlineCode",
    glyph: "<>",
    glyphClassName: "font-mono",
  },
  {
    key: "subscript",
    labelKey: "richText.subscript",
    glyph: "X₂",
  },
  {
    key: "superscript",
    labelKey: "richText.superscript",
    glyph: "X²",
  },
]
