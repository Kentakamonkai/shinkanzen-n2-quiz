const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const avatarDirectory = path.join(__dirname, "..", "assets", "Avatars New Gen");

test("avatar image files use descriptive, normalized filenames", () => {
  const files = fs.readdirSync(avatarDirectory).filter((name) => /\.(png|jpe?g|webp|gif)$/i.test(name));
  assert.ok(files.length > 0, "avatar directory should contain image assets");
  const invalid = files.filter((name) =>
    /Gemini_Generated_Image|[A-Z\s()]/.test(name) || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.(png|jpe?g|webp|gif)$/i.test(name)
  );
  assert.deepEqual(invalid, [], "all avatar filenames should be descriptive kebab-case names");
  assert.equal(new Set(files).size, files.length, "avatar filenames should be unique");
});
