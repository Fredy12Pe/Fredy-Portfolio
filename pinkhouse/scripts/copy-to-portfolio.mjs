// Copies the static export into the portfolio's public folder, so it is served at /pinkhouse.
import { cpSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "../out");
const dest = path.resolve(here, "../../public/pinkhouse");

if (!existsSync(out)) throw new Error("No out/ folder. Run `next build` first.");
rmSync(dest, { recursive: true, force: true });
cpSync(out, dest, { recursive: true });
console.log(`Copied ${out} → ${dest}`);
