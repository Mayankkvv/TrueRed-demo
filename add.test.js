const { existsSync, readFileSync } = require("node:fs");

if (!existsSync("/.dockerenv") ||
    readFileSync("/sys/fs/cgroup/memory.max", "utf8").trim() !== "1073741824" ||
    readFileSync("/sys/fs/cgroup/cpu.max", "utf8").trim() !== "100000 100000") {
  throw new Error("Run only in the limited TrueRed container");
}

test("allocates until the container runs out of memory", () => {
  const blocks = [];
  const pause = new Int32Array(new SharedArrayBuffer(4));
  while (true) {
    blocks.push(Buffer.alloc(4 * 1024 * 1024, 1));
    Atomics.wait(pause, 0, 0, 100);
  }
});
