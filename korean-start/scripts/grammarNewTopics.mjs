import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadBatches() {
  const names = ["grammar-new-batch1.json", "grammar-new-batch2.json", "grammar-new-batch3.json"];
  const out = [];
  for (const name of names) {
    const p = path.join(__dirname, name);
    if (!fs.existsSync(p)) continue;
    const part = JSON.parse(fs.readFileSync(p, "utf8"));
    if (!Array.isArray(part)) throw new Error(name + " must be array");
    out.push(...part);
  }
  return out;
}

export const newTopics = loadBatches();
