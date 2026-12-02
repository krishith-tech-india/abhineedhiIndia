import { copyFile, cp, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const pdfjs = join(project, "node_modules", "pdfjs-dist");
const target = join(project, "public", "pdf-viewer");

await mkdir(target, { recursive: true });
await Promise.all([
  copyFile(join(pdfjs, "build", "pdf.worker.min.mjs"), join(target, "pdf.worker.min.mjs")),
  copyFile(join(pdfjs, "LICENSE"), join(target, "LICENSE")),
  ...["wasm", "iccs", "cmaps", "standard_fonts"].map((folder) =>
    cp(join(pdfjs, folder), join(target, folder), { recursive: true }),
  ),
]);
