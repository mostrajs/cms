import type { ClientText, LayoutItemConfig } from "../config/types/field"

/** What lays fields out: a section, a tab of its tabs, or a node in one. */
export type LayoutContainer =
  "section" | "tab" | Exclude<LayoutItemConfig<ClientText>, string>["type"]
