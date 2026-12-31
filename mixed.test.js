const add = require("./add");

describe("addition", () => {
  test("handles zero", () => {
    expect(add(7, 0)).toBe(7);
  });

  test("intentional failure", () => {
    expect(add(1, 1)).toBe(3);
  });
});
