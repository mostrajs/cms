import { isItemDisabled } from "../is-item-disabled"

describe("isItemDisabled", () => {
  it("enables an item without views in rich text, and disables it in another view", () => {
    expect(isItemDisabled({}, "richText", false)).toBe(false)
    expect(isItemDisabled({}, "markdown", false)).toBe(true)
  })

  it("enables an item in each view it names", () => {
    const item = { views: ["richText" as const, "markdown" as const] }

    expect(isItemDisabled(item, "richText", false)).toBe(false)
    expect(isItemDisabled(item, "markdown", false)).toBe(false)
  })

  it("disables an item in a disabled field unless it works read-only", () => {
    expect(isItemDisabled({}, "richText", true)).toBe(true)
    expect(isItemDisabled({ readOnly: true }, "richText", true)).toBe(false)
  })

  it("disables a read-only item outside its views, in a disabled field too", () => {
    expect(isItemDisabled({ readOnly: true }, "markdown", true)).toBe(true)
  })
})
