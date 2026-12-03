import { ACTION_KEYS } from "../../../../../../../../../shared/rich-text/actions/constants/action-keys"
import { EDITOR_ITEMS } from "../list-editor-items"

// Jest compiles no `.tsx`, so each component folder is replaced by a stand-in: the test reads the list.
jest.mock("../../block-type-menu", () => ({ BlockTypeMenu: () => null }))
jest.mock("../../../features/text-format/text-format-button", () => ({
  FormatButtons: () => null,
}))
jest.mock("../../../features/full-screen/full-screen-button", () => ({
  FullScreenButton: () => null,
}))
jest.mock("../../history-buttons", () => ({ HistoryButtons: () => null }))
jest.mock("../../../features/link/link-popover", () => ({
  LinkPopover: () => null,
}))
jest.mock("../../../features/list/list-button", () => ({
  ListButtons: () => null,
}))
jest.mock(
  "../../../features/markdown-view-action/markdown-view-menu-item",
  () => ({
    MarkdownViewMenuItem: () => null,
  })
)

describe("EDITOR_ITEMS", () => {
  it("holds one item in the Actions menu for every built-in action, under the action's key", () => {
    const actionItemKeys = EDITOR_ITEMS.filter(
      ({ placement }) => placement === "actions"
    ).map(({ key }) => key)

    expect(actionItemKeys.sort()).toEqual([...ACTION_KEYS].sort())
  })

  it("gives every item a key of its own", () => {
    const keys = EDITOR_ITEMS.map(({ key }) => key)

    expect(new Set(keys).size).toBe(EDITOR_ITEMS.length)
  })

  it("shows the Markdown view's item only in a field that turned the action on", () => {
    const item = EDITOR_ITEMS.find(({ key }) => key === "markdownView")
    const context = {
      selection: {} as never,
      view: "richText" as const,
    }

    expect(
      item?.isShown?.({
        ...context,
        settings: { features: [], actions: [] },
      })
    ).toBe(false)
    expect(
      item?.isShown?.({
        ...context,
        settings: {
          features: [],
          actions: [{ key: "markdownView", props: {} }],
        },
      })
    ).toBe(true)
  })

  it("shows the full-screen button only in a field with the full-screen feature", () => {
    const item = EDITOR_ITEMS.find(({ key }) => key === "fullScreen")
    const context = {
      selection: {} as never,
      view: "richText" as const,
    }

    expect(
      item?.isShown?.({ ...context, settings: { features: [], actions: [] } })
    ).toBe(false)
    expect(
      item?.isShown?.({
        ...context,
        settings: { features: [{ key: "fullScreen", props: {} }], actions: [] },
      })
    ).toBe(true)
  })
})
