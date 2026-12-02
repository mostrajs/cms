/** Documents per page of a store list, when neither the request nor the config sets one. */
export const STORE_PAGE_SIZE = 20

/** The most documents a store list answers in one page. */
export const STORE_PAGE_SIZE_MAX = 100

/** The ways a row of a table is edited. */
export const EDIT_MODES = ["page", "drawer"]

export const STATUSES = ["draft", "published"]

/** The columns the plugin writes on every document, with the DML type each must have. */
export const DOCUMENT_COLUMN_TYPES: Record<string, string> = {
  status: "enum",
  published_at: "dateTime",
  created_by: "text",
  updated_by: "text",
}

/** The columns the plugin writes on every document, kept out of the fields. */
export const DOCUMENT_COLUMNS = Object.keys(DOCUMENT_COLUMN_TYPES)

/** Column types a table cell cannot show as one value. */
export const NON_SCALAR_TYPES = ["json", "array"]

/** The types of action the Admin knows how to show. */
export const ACTION_TYPES = ["create", "collection", "route", "link"]

/** The columns every document has and the store answers, beside its fields. */
export const DOCUMENT_STORE_COLUMNS = ["id", "published_at", "updated_at"]

/** The columns of the plugin's own a table may list. */
export const DOCUMENT_SYSTEM_COLUMNS = [
  "id",
  "status",
  "published_version",
  "created_at",
  "updated_at",
]

/** The system columns the list orders by: the model's columns, which leave `id` and the version out. */
export const SORTABLE_SYSTEM_COLUMNS = ["status", "created_at", "updated_at"]

/** The most documents a page of a table shows. */
export const PAGE_SIZE_MAX = 100

/** The field types an editor filters a table by. */
export const FILTER_FIELD_TYPES = ["select", "boolean"]

/** The parameters a table keeps in the URL, beside its filters under their fields' names. */
export const TABLE_PARAMS = ["q", "order", "status", "offset"]

/** The field kinds the Admin list filters by. */
export const ADMIN_FILTER_KINDS = ["select", "relationship", "boolean"]
