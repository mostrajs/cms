import { ACTION_KEYS } from "../../../../../../../../../shared/rich-text/actions/constants/action-keys"
import { DEFAULT_FEATURES } from "../../../../../../../../../shared/rich-text/features/constants/default-features"
import { FEATURE_DEFINITIONS } from "../../../../../../../../../shared/rich-text/features/feature-definitions"
import type { RichTextEditorSettings } from "../../../../types/editor-settings"
import type { EditorItemContext } from "../../../types/editor-item"
import type { SelectionState } from "../../../types/selection-state"
import type { TextFormatKey } from "../../../types/text-format"
import { listEditorItems } from "../list-editor-items"

/**
 * Builds the formats of text with the given ones.
 *
 * @param keys - The format features whose formats the text has.
 * @returns Per format feature, whether the text has its format.
 */
const formatsOf = (...keys: TextFormatKey[]): SelectionState["formats"] =>
  Object.fromEntries(
    Object.values(FEATURE_DEFINITIONS).flatMap(({ key, textFormat }) =>
      textFormat ? [[key, keys.includes(key as TextFormatKey)]] : []
    )
  ) as SelectionState["formats"]

/** A caret in a paragraph with no format, list or link. */
const NO_FORMAT_SELECTION: SelectionState = {
  formats: formatsOf(),
  block: "paragraph",
  listType: null,
  link: null,
  isCollapsed: true,
}

/**
 * Builds what decides whether an item shows.
 *
 * @param settings - The field's features and actions; none when left out.
 * @param selection - What the selection holds; a plain caret when left out.
 * @returns The context.
 */
const contextOf = (
  settings: Partial<RichTextEditorSettings> = {},
  selection: Partial<SelectionState> = {}
): EditorItemContext => ({
  settings: { features: [], actions: [], ...settings },
  selection: { ...NO_FORMAT_SELECTION, ...selection },
  view: "richText",
})

/** A field with every built-in feature and action. */
const EVERY_SETTING: RichTextEditorSettings = {
  features: DEFAULT_FEATURES,
  actions: ACTION_KEYS.map((key) => ({ key, props: {} })),
}

/**
 * Tells whether an item shows for a field and a selection.
 *
 * @param key - The item's key.
 * @param settings - The field's features and actions; none when left out.
 * @param selection - What the selection holds; a plain caret when left out.
 * @returns Whether `listEditorItems` lists the item.
 */
const isShown = (
  key: string,
  settings: Partial<RichTextEditorSettings> = {},
  selection: Partial<SelectionState> = {}
): boolean =>
  listEditorItems(contextOf(settings, selection)).some(
    (item) => item.key === key
  )

describe("listEditorItems", () => {
  it("lists the toolbar's items in their order, the text formats and the lists each in a group", () => {
    const toolbar = listEditorItems(contextOf(EVERY_SETTING)).filter(
      ({ placement }) => placement === "toolbar"
    )

    expect(toolbar.map(({ key, group }) => [key, group])).toEqual([
      ["history", undefined],
      ["blockType", undefined],
      ["bold", "format"],
      ["italic", "format"],
      ["underline", "format"],
      ["strikethrough", "format"],
      ["inlineCode", "format"],
      ["subscript", "format"],
      ["superscript", "format"],
      ["unorderedList", "list"],
      ["orderedList", "list"],
      ["link", undefined],
      ["fullScreen", undefined],
    ])
  })

  it("lists the same order whatever the field's order of its features", () => {
    const keys = listEditorItems(
      contextOf({ features: [...DEFAULT_FEATURES].reverse() })
    ).map(({ key }) => key)

    expect(keys).toEqual(
      listEditorItems(contextOf({ features: DEFAULT_FEATURES })).map(
        ({ key }) => key
      )
    )
  })

  it("holds an item for every feature that adds a text format", () => {
    const formatKeys = Object.values(FEATURE_DEFINITIONS)
      .filter(({ textFormat }) => textFormat !== undefined)
      .map(({ key }) => key)
    const formatItemKeys = listEditorItems(contextOf(EVERY_SETTING))
      .filter(({ group }) => group === "format")
      .map(({ key }) => key)

    expect(formatItemKeys.sort()).toEqual(formatKeys.sort())
  })

  it("holds one item in the Actions menu for every built-in action, under the action's key", () => {
    const actionItemKeys = listEditorItems(contextOf(EVERY_SETTING))
      .filter(({ placement }) => placement === "actions")
      .map(({ key }) => key)

    expect(actionItemKeys.sort()).toEqual([...ACTION_KEYS].sort())
  })

  it("gives every item a key of its own", () => {
    const keys = listEditorItems(contextOf(EVERY_SETTING)).map(({ key }) => key)

    expect(new Set(keys).size).toBe(keys.length)
  })

  it("lists only undo and redo for a field without features or actions", () => {
    expect(listEditorItems(contextOf()).map(({ key }) => key)).toEqual([
      "history",
    ])
  })

  it("shows a format's button with its feature, or over text that has the format", () => {
    expect(isShown("underline")).toBe(false)
    expect(
      isShown("underline", { features: [{ key: "underline", props: {} }] })
    ).toBe(true)
    expect(isShown("underline", {}, { formats: formatsOf("underline") })).toBe(
      true
    )
  })

  it("shows a list's button with its feature, or inside its list", () => {
    expect(isShown("orderedList", {}, { listType: "bullet" })).toBe(false)
    expect(
      isShown("orderedList", { features: [{ key: "orderedList", props: {} }] })
    ).toBe(true)
    expect(isShown("orderedList", {}, { listType: "number" })).toBe(true)
  })

  it("shows the link button with links, or inside a stored link", () => {
    expect(isShown("link")).toBe(false)
    expect(
      isShown(
        "link",
        {},
        { link: { url: "https://example.com", target: null } }
      )
    ).toBe(true)
  })

  it("shows the Markdown view's item only in a field that turned the action on", () => {
    expect(isShown("markdownView")).toBe(false)
    expect(
      isShown("markdownView", { actions: [{ key: "markdownView", props: {} }] })
    ).toBe(true)
  })

  it("shows the full-screen button only in a field with the full-screen feature", () => {
    expect(isShown("fullScreen")).toBe(false)
    expect(
      isShown("fullScreen", { features: [{ key: "fullScreen", props: {} }] })
    ).toBe(true)
  })
})
