import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const hubRoot = resolve(here, "..");
const srcKit = resolve(hubRoot, "kit");
const destKit = resolve(hubRoot, "public", "kit");

rmSync(destKit, { recursive: true, force: true });
mkdirSync(destKit, { recursive: true });
cpSync(srcKit, destKit, { recursive: true });

// Keep only web-served kit files in public/kit (js, css, d.ts, i18n, md, tsx)
console.log(`Synced canonical kit from ${srcKit} -> ${destKit}`);
