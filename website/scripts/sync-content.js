const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = path.join(__dirname, "..", "..");
const DEST = path.join(__dirname, "..", "content");

if (!fs.existsSync(DEST)) {
  fs.mkdirSync(DEST, { recursive: true });
}

const files = fs.readdirSync(PROJECT_ROOT).filter(
  (file) => file.endsWith(".md") && !/^readme\.md$/i.test(file),
);

for (const file of files) {
  fs.copyFileSync(path.join(PROJECT_ROOT, file), path.join(DEST, file));
}

console.log(`Synced ${files.length} markdown files to content/`);
