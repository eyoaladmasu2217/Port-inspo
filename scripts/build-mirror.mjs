import fs from "node:fs";
import path from "node:path";

const source = path.resolve("site");
const target = path.resolve("dist");

if (!fs.existsSync(source)) {
  console.error("site/ mirror not found. Run the mirror download first.");
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, {
  recursive: true,
  filter: (file) => !/_(progress|mirror-report)\.json$/.test(file),
});

console.log(`Copied ${source} to ${target}`);
