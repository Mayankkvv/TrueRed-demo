const add = require("./add");

test("adds 2 and 3 after 15 seconds", async () => {
  console.log("Slow test started");
  await new Promise(resolve => setTimeout(resolve, 15000));
  expect(add(2, 3)).toBe(5);
}, 25000);
