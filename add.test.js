const { existsSync, readFileSync } = require("node:fs");

if (!existsSync("/.dockerenv") ||
    readFileSync("/sys/fs/cgroup/memory.max", "utf8").trim() !== "1073741824" ||
    readFileSync("/sys/fs/cgroup/cpu.max", "utf8").trim() !== "100000 100000") {
  throw new Error("Run only in the limited TrueRed container");
}

test("loops until the run times out", () => {
  while (true) {}
});
