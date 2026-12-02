export type CmsDocumentStatus = "draft" | "published"

/** A document as a list returns it: the row's columns, without relations or areas. */
export type CmsDocument = {
  id: string
  status: CmsDocumentStatus
  updated_at: string | Date
  [column: string]: unknown
}
