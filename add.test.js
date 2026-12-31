const add = require("./add");

test("adds 2 and 3 after 15 seconds", async () => {
  for (let second = 1; second <= 15; second++) {
    console.log("Slow test second", second);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  expect(add(2, 3)).toBe(5);
}, 25000);
