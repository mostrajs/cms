/** The events the CMS emits, one per write, after its last write step. */
export const DocumentEvents = {
  DOCUMENT_CREATED: "cms.document.created",
  DOCUMENT_UPDATED: "cms.document.updated",
  DOCUMENT_DELETED: "cms.document.deleted",
} as const

/** One line of an error message: a dot path, a colon, the message. */
export const ERROR_LINE = /^([A-Za-z_]\w*(?:\.\w+)*): (.+)$/

/** The columns a block needs to sit in its tree, whatever the store answers of it. */
export const BLOCK_PLACE_COLUMNS = ["id", "rank", "area_id"]

/** The columns of an area row the tree is built from. */
export const AREA_ROW_FIELDS = ["areas.id", "areas.name", "areas.parent_id"]

/** How a refused save or publish from an outdated form ends, so the Admin can offer a reload. */
export const STALE_VERSION_HINT = "Reload to see it."

/** The message of an empty value a field needs, unless its schema gives its own. */
export const REQUIRED_MESSAGE = "Required"
