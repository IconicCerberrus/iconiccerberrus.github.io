import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
const read = (file) => readFileSync(join("dist", file), "utf8");
const projects = JSON.parse(readFileSync("src/content/projects.json", "utf8"));
const routes = [
  "index",
  "work",
  "playground",
  "skills",
  "about",
  ...projects.map((p) => p.id + "-en"),
].map((name) => name + ".html");
test("Publish only the English portfolio", () => {
  assert.deepEqual(
    readdirSync("dist")
      .filter((name) => name.endsWith(".html"))
      .sort(),
    routes.slice().sort(),
  );
  assert.equal(
    Buffer.compare(
      readFileSync("public/Bardiya-Amiri-EN.pdf"),
      readFileSync("dist/Bardiya-Amiri-EN.pdf"),
    ),
    0,
  );
  assert.ok(!existsSync("dist/Bardiya-Amiri-FA.pdf"));
});
test("Keep all project routes and interactive samples reachable", () => {
  assert.equal(projects.length, 7);
  for (const p of projects) {
    const page = p.id + "-en.html";
    assert.ok(read("work.html").includes('href="' + page + '"'));
    assert.equal(read(page).includes('id="sample"'), p.url === "#sample");
    if (p.demoTitle) assert.ok(read("playground.html").includes(p.name));
  }
});
for (const file of routes)
  test(file + " is prerendered with valid links and assets", () => {
    const html = read(file);
    assert.match(html, /<html lang="en"/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.match(html, /rel="canonical"/);
    assert.ok(
      read("sitemap.xml").includes(file === "index.html" ? ".io/</loc>" : file),
    );
    assert.doesNotMatch(html, /undefined|NaN|fa\.html|[\u0600-\u06ff]/);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https:|tel:|mailto:|data:)/.test(url)) continue;
      const [path, id] = url.split("#");
      const target = path === "/" ? "index.html" : path || file;
      assert.ok(existsSync(join("dist", target)), target);
      if (id) assert.ok(read(target).includes('id="' + id + '"'), url);
    }
  });
