import type { ResolvedRichTextFeature } from "../../../../../../../../../shared/rich-text/types/feature"
import { listBlockTypeOptions } from "../list-block-type-options"

const BOLD: ResolvedRichTextFeature = { key: "bold", props: {} }
const QUOTE: ResolvedRichTextFeature = { key: "blockquote", props: {} }

/**
 * Builds a heading feature of the given levels.
 *
 * @param sizes - The levels.
 * @returns The feature.
 */
const headingOf = (
  ...sizes: ("h1" | "h2" | "h3" | "h4")[]
): ResolvedRichTextFeature => ({
  key: "heading",
  props: { enabledHeadingSizes: sizes },
})

describe("listBlockTypeOptions", () => {
  it("offers a paragraph, the heading feature's sizes and a quote, in that order", () => {
    expect(
      listBlockTypeOptions([BOLD, headingOf("h2", "h3"), QUOTE], "paragraph")
    ).toEqual({ options: ["paragraph", "h2", "h3", "quote"], visible: true })
  })

  it("leaves out what the field lacks, and shows with quotes alone", () => {
    expect(listBlockTypeOptions([QUOTE], "paragraph")).toEqual({
      options: ["paragraph", "quote"],
      visible: true,
    })
  })

  it("hides in a field without headings and quotes, or whose heading feature has no size", () => {
    const lists: ResolvedRichTextFeature[] = [
      BOLD,
      { key: "unorderedList", props: {} },
    ]

    expect(listBlockTypeOptions(lists, "paragraph")).toEqual({
      options: ["paragraph"],
      visible: false,
    })
    expect(listBlockTypeOptions([headingOf()], "paragraph").visible).toBe(false)
    expect(listBlockTypeOptions([BOLD], "list").visible).toBe(false)
    expect(listBlockTypeOptions([BOLD], null).visible).toBe(false)
  })

  it("shows while the selection sits in a block the field does not allow, offering a paragraph", () => {
    expect(listBlockTypeOptions([BOLD], "h2")).toEqual({
      options: ["paragraph"],
      visible: true,
    })
    expect(listBlockTypeOptions([headingOf("h2")], "h4")).toEqual({
      options: ["paragraph", "h2"],
      visible: true,
    })
  })
})
