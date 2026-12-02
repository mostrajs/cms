import type { CmsMedia } from "./media"
/** A search of a provider's records. */
export type CmsMediaListQuery = {
  q?: string
  /** The MIME types to keep, exact or `type/*`; any type when left out. */
  mime_type?: string[]
  limit: number
  offset: number
}

/** One page of a search, with the number of records it matches. */
export type CmsMediaList = {
  media: CmsMedia[]
  count: number
}
