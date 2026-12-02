import { LINK } from "@lexical/markdown"
import { DEFAULT_FEATURES } from "../../../../../../../../../shared/rich-text/features/constants/default-features"
import { listMarkdownTransformers } from "../../../utils/list-markdown-transformers"
import { listMarkdownViewTransformers } from "../list-markdown-view-transformers"

describe("listMarkdownViewTransformers", () => {
  it("adds the link after the shortcuts of a field with links", () => {
    const transformers = listMarkdownViewTransformers(DEFAULT_FEATURES)

    expect(transformers).toHaveLength(
      listMarkdownTransformers(DEFAULT_FEATURES).length + 1
    )
    expect(transformers.at(-1)).toBe(LINK)
  })

  it("adds no link to a field without links", () => {
    const features = DEFAULT_FEATURES.filter(({ key }) => key !== "link")
    const transformers = listMarkdownViewTransformers(features)

    expect(transformers).toHaveLength(listMarkdownTransformers(features).length)
    expect(transformers).not.toContain(LINK)
  })
})
