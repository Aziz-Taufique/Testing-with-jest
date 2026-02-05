const mathsOperation = require("../calculator")

describe("Math operatins test", () => {

    test("adding 1 + 2 should be 3", () => {
        expect(mathsOperation.add(1, 2)).toBe(3);
    })

    test("diff 1 - 1 should be 0", () => {
        const result = mathsOperation.sub(1,1)
        expect(result).toBe(0);
        expect(result).not.toBe(1);
    })
})
