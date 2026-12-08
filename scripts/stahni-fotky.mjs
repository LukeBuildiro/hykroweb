// Stáhne všechny fotky z www.hykro.cz, na které web odkazuje, do public/foto/.
// Použití: node scripts/stahni-fotky.mjs  → pak nastavte NEXT_PUBLIC_LOCAL_IMAGES=1
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "lib", "data"];
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) && files.push(p); });
roots.forEach(walk);

const names = new Set();
const re = /["'`]((?:photo-|[a-z0-9-]+-photo-)[a-z0-9-]+\.(?:jpg|jpeg|png|webp|svg)|assets\/front\/images\/[a-z0-9-]+\.(?:jpg|png|svg))["'`]/g;
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(re)) names.add(m[1]);
// fotky vozů generované helperem ct([...])
for (const m of readFileSync("data/vehicles.ts", "utf8").matchAll(/ct\(\[([\d,\s]+)\]/g)) m[1].split(",").map((s) => s.trim()).filter(Boolean).forEach((id) => names.add(`photo-ct-${id}--.jpg`));

mkdirSync("public/foto/assets/front/images", { recursive: true });
let ok = 0;
for (const n of names) {
  const out = join("public/foto", n);
  if (existsSync(out)) { ok++; continue; }
  const r = await fetch(`https://www.hykro.cz/${n}`);
  if (!r.ok) { console.warn("Chyba", r.status, n); continue; }
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  ok++;
}
console.log(`Hotovo: ${ok}/${names.size} souborů v public/foto/`);
