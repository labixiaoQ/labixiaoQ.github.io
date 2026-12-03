import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);
const pages = ["index.html", "publication/index.html", "software/index.html", "blog/index.html"];

for (const page of pages) {
  test(`${page} exports complete content and valid local links`, async () => {
    const file = new URL(page, output);
    const html = await readFile(file, "utf8");
    assert.match(html, /Renmin Cheng/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.equal((html.match(/<main\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /Your site is taking shape|Codex is working/);
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|data:)/.test(value)) continue;
      let target = value.startsWith("/")
        ? new URL(value.slice(1), output)
        : new URL(value, file);
      const hash = decodeURIComponent(target.hash.slice(1));
      target.hash = "";
      target.search = "";
      if (target.pathname.endsWith("/")) target = new URL("index.html", target);
      await access(target);
      if (hash && target.pathname.endsWith(".html")) {
        const destination = await readFile(target, "utf8");
        assert.ok(destination.includes(`id="${hash}"`), `${page}: missing anchor ${value}`);
      }
    }
  });
}

test("preserves the supplied research and honest blog empty state", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const publications = await readFile(new URL("publication/index.html", output), "utf8");
  const software = await readFile(new URL("software/index.html", output), "utf8");
  const blog = await readFile(new URL("blog/index.html", output), "utf8");
  for (const html of [home, publications]) {
    assert.match(html, /WISE: A Long-Horizon Agent in Minecraft with Why-Which Reasoning/);
    assert.match(html, /Research on RCS Measurement Methods Based on Global Adaptive Extraction/);
    assert.doesNotMatch(html, /Concept illustration|wise-world\.webp/);
    for (const figure of ["wise-architecture.png", "hoi4-bench-architecture.png", "segue-architecture.png"]) {
      assert.ok(html.includes(`images/papers/${figure}`), `Missing paper figure: ${figure}`);
    }
    assert.match(html, /<strong class="paper-author-self">Renmin Cheng<\/strong>/);
    assert.equal((html.match(/class="paper-box"/g) ?? []).length, 3);
    assert.doesNotMatch(html, /paper-rcs|rcs-method\.png/);
    assert.equal((html.match(/class="gs-pub-item"/g) ?? []).length, 4);
    assert.doesNotMatch(html, /<a[^>]*href="[^"]*images\/papers\//);
    assert.match(html, /<dialog/);
  }
  assert.match(software, /github.com\/labixiaoQ\/MrSteve/);
  assert.match(blog, /No posts yet/);
  await access(new URL(".nojekyll", output));
  await access(new URL("template/fonts/fa-solid-900.woff2", output));
  await access(new URL("template/fonts/fa-brands-400.woff2", output));
});

test("clean page URLs retain working legacy shared links", async () => {
  for (const page of ["publication", "software", "blog"]) {
    const clean = await readFile(new URL(`${page}/index.html`, output), "utf8");
    const legacy = await readFile(new URL(`${page}.html`, output), "utf8");
    assert.equal(legacy, clean, `${page}: legacy link must serve the current page`);
  }
  for (const file of pages) {
    const html = await readFile(new URL(file, output), "utf8");
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|data:)/.test(href)) continue;
      assert.doesNotMatch(href, /\.html(?:[?#]|$)/, `${file}: legacy navigation link ${href}`);
    }
  }
});
