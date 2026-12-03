import { getTextFormat } from "../get-text-format"
import { TEXT_FORMATS } from "../../toolbar/constants/text-formats"
import type { TextFormatKey } from "../../types/text-format"

describe("getTextFormat", () => {
  it("gives every format of the toolbar Lexical's name of it", () => {
    expect(TEXT_FORMATS.map(({ key }) => getTextFormat(key))).toEqual([
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "code",
      "subscript",
      "superscript",
    ])
  })

  it("throws for a feature whose definition names no text format", () => {
    expect(() => getTextFormat("heading" as TextFormatKey)).toThrow(
      'The rich text feature "heading" names no text format'
    )
  })
})
