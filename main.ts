import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "6'0\" on my profile, 3.5 inches in real life. I bump into walls, nibble cables, get stuck under the couch — but I always come home to my dock. Swipe right and I'll clean up after us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
