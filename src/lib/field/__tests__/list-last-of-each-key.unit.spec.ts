import { listLastOfEachKey } from "../list-last-of-each-key"

describe("listLastOfEachKey", () => {
  it("keeps the last of two items with one key, at its own position", () => {
    expect(
      listLastOfEachKey([
        { key: "bold", props: 1 },
        { key: "link", props: 2 },
        { key: "bold", props: 3 },
      ])
    ).toEqual([
      { key: "link", props: 2 },
      { key: "bold", props: 3 },
    ])
  })

  it("keeps a list without a repeated key as it is", () => {
    const items = [{ key: "bold" }, { key: "italic" }]

    expect(listLastOfEachKey(items)).toEqual(items)
  })
})
