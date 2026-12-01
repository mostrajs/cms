import { RICH_TEXT_FEATURE_DEFINITIONS } from "../../../../../../../../shared/rich-text/features/rich-text-feature-definitions"
import { TEXT_FORMATS } from "../text-formats"

describe("TEXT_FORMATS", () => {
  it("holds one button for every feature that adds a text format, and no other", () => {
    const formatFeatureKeys = Object.values(RICH_TEXT_FEATURE_DEFINITIONS)
      .filter((definition) => definition.textFormat !== undefined)
      .map((definition) => definition.key)

    expect(TEXT_FORMATS.map(({ key }) => key).sort()).toEqual(
      formatFeatureKeys.sort()
    )
  })

  it("gives every button a label of its own", () => {
    const labelKeys = TEXT_FORMATS.map(({ labelKey }) => labelKey)

    expect(new Set(labelKeys).size).toBe(TEXT_FORMATS.length)
  })
})
