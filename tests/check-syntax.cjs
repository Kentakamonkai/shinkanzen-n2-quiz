"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const ignored = new Set([".git", "node_modules", "artifacts", "test-results", "playwright-report"]);
const extensions = new Set([".js", ".cjs", ".mjs"]);
const files = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(directory, entry.name));
      continue;
    }
    if (entry.isFile() && extensions.has(path.extname(entry.name))) {
      files.push(path.join(directory, entry.name));
    }
  }
}

walk(root);
const failures = [];
for (const file of files.sort()) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    failures.push({ file: path.relative(root, file), output: (result.stderr || result.stdout || "Syntax check failed").trim() });
  }
}

if (failures.length) {
  for (const failure of failures) {
    process.stderr.write("\n✗ " + failure.file + "\n" + failure.output + "\n");
  }
  process.stderr.write("\n" + failures.length + " JavaScript file(s) failed syntax validation.\n");
  process.exitCode = 1;
} else {
  process.stdout.write("✓ Syntax valid: " + files.length + " JavaScript files checked.\n");
}
