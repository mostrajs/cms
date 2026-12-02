import { ACTION_KEYS } from "../constants/action-keys"
import { MarkdownViewAction } from "../markdown-view-action"

describe("MarkdownViewAction", () => {
  it("returns the Markdown view without options, under a key the registry knows", () => {
    expect(MarkdownViewAction()).toEqual({ key: "markdownView", props: {} })
    expect(ACTION_KEYS).toContain(MarkdownViewAction().key)
  })
})
