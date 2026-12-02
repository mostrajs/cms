import type { TextFormat } from "../types/toolbar-control"

/**
 * The text formats, in the toolbar's order. Bold and italic draw their letters with an inline style, as
 * neither the dashboard nor `@medusajs/ui` holds `font-semibold`, `italic` or `font-serif`.
 */
export const TEXT_FORMATS: TextFormat[] = [
  {
    key: "bold",
    labelKey: "richText.bold",
    glyph: "B",
    glyphStyle: { fontWeight: 600 },
  },
  {
    key: "italic",
    labelKey: "richText.italic",
    glyph: "I",
    glyphStyle: { fontFamily: "serif", fontStyle: "italic" },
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
