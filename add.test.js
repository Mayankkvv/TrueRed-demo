const { existsSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

const marker = join(tmpdir(), "truered-flaky-on-rerun");
const rerun = existsSync(marker);
if (!rerun) writeFileSync(marker, "seen");

test("A", () => {
  expect(rerun).toBe(false);
});

test("B", () => {
  expect(rerun).toBe(true);
});
