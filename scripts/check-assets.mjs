import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const data = async (name) => JSON.parse(await readFile(join(project, "src", "data", name), "utf8"));
const [media, tooling, gallery, company] = await Promise.all([
  data("media.json"), data("tooling.json"), data("components.json"), data("company.json"),
]);

const referenced = [
  ...Object.values(tooling).flatMap((projects) => projects.flatMap((item) => item.photos)),
  ...gallery, ...company.leadership, ...company.clients, ...company.customers,
];

for (const { asset } of referenced) {
  if (!media[asset]) throw new Error(`Missing media entry ${asset}`);
}
for (const [process, entries] of Object.entries(tooling)) {
  const slugs = new Set(entries.map((entry) => entry.slug));
  if (slugs.size !== entries.length) throw new Error(`Duplicate ${process} tooling slug`);
}
for (const item of gallery) {
  if (item.tooling && !tooling[item.process].some(({ slug }) => slug === item.tooling)) {
    throw new Error(`Missing tooling target for ${item.name}`);
  }
}

await Promise.all(Object.values(media).flatMap(({ src, small }) =>
  [src, small].filter(Boolean).map((url) => access(join(project, "public", decodeURIComponent(url.slice(1))))),
));

const originals = {
  "Abhinitee India.pdf": "2a190f5b4e1b27b9486efd97bf0931c201f9e714d971c1760189445ad41c284a",
  "Abhinitee_India_Brochure_2026_Web.pdf": "f424bf2e5e9460869277869714a3ea742b8b0c07792344f863321a12571045ba",
};

for (const [file, expected] of Object.entries(originals)) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(join(project, "public", "documents", file))) hash.update(chunk);
  if (hash.digest("hex") !== expected) throw new Error(`Brochure contents differ from the supplied source: ${file}`);
}

console.log("Brochure integrity, catalogue references and static media verified.");
