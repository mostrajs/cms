import { findFeature } from "../../../../../../../../shared/rich-text/utils/find-feature"
import type { EditorItem } from "../../types/editor-item"
import { BlockTypeMenu } from "../block-type-menu"
import { listBlockTypeOptions } from "./list-block-type-options"
import { listTextFormats } from "./list-text-formats"
import { FormatButtons } from "../../features/text-format/text-format-button"
import { FullScreenButton } from "../../features/full-screen/full-screen-button"
import { HistoryButtons } from "../history-buttons"
import { LinkPopover } from "../../features/link/link-popover"
import { ListButtons } from "../../features/list/list-button"
import { MarkdownViewMenuItem } from "../../features/markdown-view-action/markdown-view-menu-item"

/**
 * The editor's items, in their order: undo and redo, the block type menu, the text formats, the lists,
 * the link, and full screen on the toolbar, then the Markdown view in the "Actions" menu. Each feature's
 * item shows when the field has one of its features or the selection holds what it sets, and an
 * action's when the field turned it on. Full screen shows with its feature, in every view and in a
 * disabled field. A new feature's controls or a new action join as one more entry. Keys
 * are camelCase, as the config's feature and action keys are, and an action's item takes its action's.
 */
export const EDITOR_ITEMS: EditorItem[] = [
  {
    key: "history",
    placement: "toolbar",
    Component: HistoryButtons,
  },
  {
    key: "blockType",
    placement: "toolbar",
    isShown: ({ settings: { features }, selection }) =>
      listBlockTypeOptions(features, selection.block).visible,
    Component: BlockTypeMenu,
  },
  {
    key: "format",
    placement: "toolbar",
    isShown: ({ settings, selection }) =>
      listTextFormats(settings, selection).length > 0,
    Component: FormatButtons,
  },
  {
    key: "list",
    placement: "toolbar",
    isShown: ({ settings: { features }, selection }) =>
      findFeature(features, "unorderedList") !== undefined ||
      findFeature(features, "orderedList") !== undefined ||
      selection.listType !== null,
    Component: ListButtons,
  },
  {
    key: "link",
    placement: "toolbar",
    isShown: ({ settings: { features }, selection }) =>
      findFeature(features, "link") !== undefined || selection.link !== null,
    Component: LinkPopover,
  },
  {
    key: "fullScreen",
    placement: "toolbar",
    isShown: ({ settings: { features } }) =>
      findFeature(features, "fullScreen") !== undefined,
    views: ["richText", "markdown"],
    readOnly: true,
    Component: FullScreenButton,
  },
  {
    key: "markdownView",
    placement: "actions",
    views: ["richText", "markdown"],
    // A field turned disabled with the view open still leads back to rich text.
    readOnly: ["markdown"],
    isShown: ({ settings: { actions } }) =>
      actions.some(({ key }) => key === "markdownView"),
    Component: MarkdownViewMenuItem,
  },
]
