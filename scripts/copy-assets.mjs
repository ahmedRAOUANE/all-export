import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const outputDir = resolve("build/plugin");

await mkdir(outputDir, { recursive: true });

const assets = [
    "manifest.json",
    "styles.css",
];

for (const asset of assets) {
    try {
        await copyFile(asset, resolve(outputDir, asset));
        console.log(`✓ Copied ${asset}`);
    } catch (err) {
        console.warn(`Skipping ${asset} (${err.code ?? err.message})`);
    }
}