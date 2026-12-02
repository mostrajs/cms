import { MarkdownViewAction } from "../../../shared/rich-text/actions/markdown-view-action"
import { DEFAULT_ACTIONS } from "../../../shared/rich-text/actions/constants/default-actions"
import type { RichTextAction } from "../../../shared/rich-text/types/action"
import { prepareRichTextActions } from "../prepare-rich-text-actions"

const PATH = "config: richText"

describe("prepareRichTextActions", () => {
  it("takes the fallback when the actions are left out", () => {
    expect(
      prepareRichTextActions(
        undefined,
        { defaultActions: DEFAULT_ACTIONS },
        DEFAULT_ACTIONS,
        PATH
      )
    ).toBe(DEFAULT_ACTIONS)
  })

  it("resolves a list, keeping the last of two actions with one key", () => {
    expect(
      prepareRichTextActions(
        [MarkdownViewAction(), { key: "markdownView" }],
        { defaultActions: DEFAULT_ACTIONS },
        DEFAULT_ACTIONS,
        PATH
      )
    ).toEqual([{ key: "markdownView", props: {} }])
  })

  it("runs a function once with a copy of its params", () => {
    const rootActions = [{ key: "markdownView" as const, props: {} }]
    const actions = jest.fn(({ rootActions: given }) => {
      given.length = 0

      return [MarkdownViewAction()]
    })

    expect(
      prepareRichTextActions(
        actions,
        { defaultActions: DEFAULT_ACTIONS, rootActions },
        [],
        PATH
      )
    ).toEqual([{ key: "markdownView", props: {} }])
    expect(actions).toHaveBeenCalledTimes(1)
    expect(rootActions).toHaveLength(1)
  })

  it.each([
    [
      "a value that is not a list",
      "markdownView",
      /"admin.actions" must be a list/,
    ],
    [
      "a value that is not one of the plugin's actions",
      ["markdownView"],
      /"admin.actions" must hold the plugin's actions/,
    ],
    [
      "props that are not an object",
      [{ key: "markdownView", props: "wide" }],
      /the "markdownView" action: its props must be an object/,
    ],
  ])("refuses %s", (_name, actions, message) => {
    expect(() =>
      prepareRichTextActions(
        actions as unknown as RichTextAction[],
        { defaultActions: DEFAULT_ACTIONS },
        DEFAULT_ACTIONS,
        PATH
      )
    ).toThrow(message)
  })

  it("refuses a function that throws, naming where it sits", () => {
    expect(() =>
      prepareRichTextActions(
        () => {
          throw new Error("no actions")
        },
        { defaultActions: DEFAULT_ACTIONS },
        DEFAULT_ACTIONS,
        PATH
      )
    ).toThrow(
      /config: richText: the "admin.actions" function threw: no actions/
    )
  })
})
