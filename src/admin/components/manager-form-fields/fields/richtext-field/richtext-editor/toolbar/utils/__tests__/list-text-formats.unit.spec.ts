import { listTextFormats } from "../list-text-formats"
import type { ResolvedRichTextFeature } from "../../../../../../../../../shared/rich-text/types/feature"
import { TEXT_FORMATS } from "../../constants/text-formats"
import type { TextFormatKey } from "../../../types/text-format"
import type { SelectionState } from "../../../types/selection-state"

/**
 * Builds the selection state of a caret whose text has the given formats.
 *
 * @param keys - The format features whose formats the text has.
 * @returns The selection state.
 */
const buildSelection = (...keys: TextFormatKey[]): SelectionState => ({
  formats: Object.fromEntries(
    TEXT_FORMATS.map(({ key }) => [key, keys.includes(key)])
  ) as Record<TextFormatKey, boolean>,
  block: "paragraph",
  listType: null,
  link: null,
  isCollapsed: true,
})

/**
 * Builds a feature without options.
 *
 * @param key - The feature's key.
 * @returns The feature.
 */
const buildFeature = (key: TextFormatKey): ResolvedRichTextFeature => ({
  key,
  props: {},
})

describe("listTextFormats", () => {
  it("lists the formats of the field's features in the toolbar's order", () => {
    const settings = {
      features: [
        buildFeature("superscript"),
        buildFeature("bold"),
        buildFeature("inlineCode"),
      ],
    }

    expect(
      listTextFormats(settings, buildSelection()).map(({ key }) => key)
    ).toEqual(["bold", "inlineCode", "superscript"])
  })

  it("lists a format the selection holds although the field lacks it, so it can be removed", () => {
    const settings = { features: [buildFeature("bold")] }

    expect(
      listTextFormats(settings, buildSelection("underline")).map(
        ({ key }) => key
      )
    ).toEqual(["bold", "underline"])
  })
})
