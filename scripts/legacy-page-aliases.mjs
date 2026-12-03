import { copyFile } from "node:fs/promises";

const output = new URL("../out/", import.meta.url);

// GitHub Pages serves the directory indexes directly. Retain the old files for
// shared links; SiteNav normalizes their URLs while preserving queries/anchors.
for (const page of ["publication", "software", "blog"]) {
  await copyFile(new URL(`${page}/index.html`, output), new URL(`${page}.html`, output));
}
