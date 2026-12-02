import { findFeature } from "../../../../../../../shared/rich-text/utils/find-feature"
import type { ToolbarControl } from "./types/toolbar-control"
import { BlockTypeMenu } from "./block-type-menu"
import { listBlockTypeOptions } from "./utils/list-block-type-options"
import { listTextFormats } from "./utils/list-text-formats"
import { FormatButtons } from "./format-buttons/format-buttons"
import { FullScreenButton } from "./full-screen-button/full-screen-button"
import { HistoryButtons } from "./history-buttons/history-buttons"
import { LinkPopover } from "./link-popover"
import { ListButtons } from "./list-buttons/list-buttons"

/**
 * The toolbar's controls, in its order: undo and redo, the block type menu, the text formats, the lists,
 * the link, and full screen. Each shows when the field has one of its features or the selection holds
 * what it sets, except full screen, which belongs to no feature and always shows. A new feature's
 * controls join as one more entry.
 */
export const TOOLBAR_CONTROLS: ToolbarControl[] = [
  {
    name: "history",
    isShown: () => true,
    Component: HistoryButtons,
  },
  {
    name: "block-type",
    isShown: ({ features }, selection) =>
      listBlockTypeOptions(features, selection.block).visible,
    Component: BlockTypeMenu,
  },
  {
    name: "format",
    isShown: (settings, selection) =>
      listTextFormats(settings, selection).length > 0,
    Component: FormatButtons,
  },
  {
    name: "list",
    isShown: ({ features }, selection) =>
      findFeature(features, "unorderedList") !== undefined ||
      findFeature(features, "orderedList") !== undefined ||
      selection.listType !== null,
    Component: ListButtons,
  },
  {
    name: "link",
    isShown: ({ features }, selection) =>
      findFeature(features, "link") !== undefined || selection.link !== null,
    Component: LinkPopover,
  },
  {
    name: "full-screen",
    isShown: () => true,
    Component: FullScreenButton,
  },
]
