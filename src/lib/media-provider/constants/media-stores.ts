import type { CmsMediaStore } from "../types/media"

/** Every kind of value a media field may store, in the order a read asks the provider for them. */
export const MEDIA_STORES: readonly CmsMediaStore[] = ["id", "url"]

/** The largest upload when the options give no `maxFileSize`: 10 MB. */
export const DEFAULT_MAX_FILE_SIZE = 10 * 1024 * 1024
