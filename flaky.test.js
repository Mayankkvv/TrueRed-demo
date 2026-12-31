const { existsSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

test("passes after the first attempt", () => {
  const marker = join(tmpdir(), "truered-flaky-marker");
  const seen = existsSync(marker);
  if (!seen) writeFileSync(marker, "seen");
  expect(seen).toBe(true);
});
