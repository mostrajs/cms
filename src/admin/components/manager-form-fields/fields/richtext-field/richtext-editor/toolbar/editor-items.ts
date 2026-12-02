import { findFeature } from "../../../../../../../shared/rich-text/utils/find-feature"
import type { EditorItem } from "./types/editor-item"
import { BlockTypeMenu } from "./block-type-menu"
import { listBlockTypeOptions } from "./utils/list-block-type-options"
import { listTextFormats } from "./utils/list-text-formats"
import { FormatButtons } from "./format-buttons"
import { FullScreenButton } from "./full-screen-button"
import { HistoryButtons } from "./history-buttons"
import { LinkPopover } from "./link-popover"
import { ListButtons } from "./list-buttons"

/**
 * The editor's items, in their order: undo and redo, the block type menu, the text formats, the lists,
 * the link, and full screen, all on the toolbar. Each feature's item shows when the field has one of
 * its features or the selection holds what it sets. Full screen belongs to no feature: it always shows,
 * in every view and in a disabled field. A new feature's controls or a new action join as one more
 * entry.
 */
export const EDITOR_ITEMS: EditorItem[] = [
  {
    key: "history",
    placement: "toolbar",
    Component: HistoryButtons,
  },
  {
    key: "block-type",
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
    key: "full-screen",
    placement: "toolbar",
    views: ["richText", "markdown"],
    readOnly: true,
    Component: FullScreenButton,
  },
]
