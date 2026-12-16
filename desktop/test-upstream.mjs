// The upstream security test uses URL.pathname as a filesystem path.
// On Windows that turns /D:/... into D:\D:\... . Keep all assertions intact.
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import assert from "node:assert/strict";

const dir = resolve(process.argv[2] || ".");
const script = join(dir, "test", "security.mjs");
const copy = join(dir, "test", "security-ld-" + process.pid + ".mjs");
const original = readFileSync(script, "utf8");
const pathExpression = 'new URL("..", import.meta.url).pathname';
assert.equal(original.split(pathExpression).length, 2);
const source = original.replace("import { pathToFileURL }", "import { fileURLToPath, pathToFileURL }")
  .replace(pathExpression, 'fileURLToPath(new URL("..", import.meta.url))');
writeFileSync(copy, source, { flag: "wx" });
try {
  execFileSync(process.execPath, [copy], { cwd: dir, stdio: "inherit" });
} finally {
  unlinkSync(copy);
}
