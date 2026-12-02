import {
  BOLD_ITALIC_STAR,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  HEADING,
  INLINE_CODE,
  ITALIC_STAR,
  LINK,
  ORDERED_LIST,
  QUOTE,
  STRIKETHROUGH,
  UNORDERED_LIST,
} from "@lexical/markdown"
import { DEFAULT_FEATURES } from "../../../../../../../../shared/rich-text/features/constants/default-features"
import type { ResolvedRichTextFeature } from "../../../../../../../../shared/rich-text/types/feature"
import { listMarkdownTransformers } from "../list-markdown-transformers"

/**
 * Resolves the default features as the registry would, headings `h2` and `h3`.
 *
 * @returns The features.
 */
const resolveDefaults = (): ResolvedRichTextFeature[] =>
  DEFAULT_FEATURES.map((feature) =>
    feature.key === "heading"
      ? { key: "heading", props: { enabledHeadingSizes: ["h2", "h3"] } }
      : feature
  ) as ResolvedRichTextFeature[]

describe("listMarkdownTransformers", () => {
  it("lists the shortcuts of the default features, a heading of the field's own first", () => {
    const transformers = listMarkdownTransformers(resolveDefaults())

    expect(transformers[0]).not.toBe(HEADING)
    expect(transformers[0].type).toBe("element")
    expect(transformers.slice(1)).toEqual(
      expect.arrayContaining([
        QUOTE,
        UNORDERED_LIST,
        ORDERED_LIST,
        INLINE_CODE,
        BOLD_ITALIC_STAR,
        BOLD_STAR,
        ITALIC_STAR,
        STRIKETHROUGH,
      ])
    )
  })

  it("never lists the link shortcut", () => {
    expect(listMarkdownTransformers(resolveDefaults())).not.toContain(LINK)
  })

  it("lists only bold for a field of bold alone", () => {
    expect(listMarkdownTransformers([{ key: "bold", props: {} }])).toEqual([
      BOLD_STAR,
      BOLD_UNDERSCORE,
    ])
  })

  it("lists nothing for a field without a feature Markdown writes", () => {
    expect(
      listMarkdownTransformers([
        { key: "underline", props: {} },
        { key: "subscript", props: {} },
      ])
    ).toEqual([])
  })
})
