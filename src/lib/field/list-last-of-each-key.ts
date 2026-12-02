/**
 * Lists the items of a list, keeping of two with one key the last, at its own position: what a config's
 * list of rich text features or actions means when it names one twice.
 *
 * @param items - The items, each with its key.
 * @returns The items, each key once.
 */
export const listLastOfEachKey = <TItem extends { key: string }>(
  items: readonly TItem[]
): TItem[] =>
  items.filter(
    (item, index) =>
      !items.slice(index + 1).some((later) => later.key === item.key)
  )
