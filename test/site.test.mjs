import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const projects = JSON.parse(read("src/content/projects.json"));
const pages = readdirSync("dist").filter((name) => name.endsWith(".html"));
test("one home and one page per project in each language", () => {
  assert.equal(pages.length, 2 * (projects.length + 1));
  for (const lang of ["en", "fa"]) {
    const home = lang === "en" ? "index.html" : "fa.html";
    const html = read("dist/" + home);
    assert.equal(html.match(/class="card"/g).length, projects.length);
    for (const { id, url } of projects) {
      const link = id + "-" + lang + ".html";
      assert.ok(html.includes('href="' + link + '"'));
      const page = read("dist/" + link);
      assert.ok(
        page.includes(
          'href="' + id + "-" + (lang === "en" ? "fa" : "en") + '.html"',
        ),
      );
      assert.equal(page.includes('id="sample"'), url === "#sample");
    }
  }
});
for (const file of pages)
  test(file + " has valid references and direction", () => {
    const html = read("dist/" + file);
    const fa = file === "fa.html" || file.endsWith("-fa.html");
    assert.ok(
      html.includes(fa ? 'lang="fa" dir="rtl"' : 'lang="en" dir="ltr"'),
    );
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.doesNotMatch(html, /onclick=|<script>|undefined|\{\{/);
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https:|tel:|mailto:)/.test(url)) continue;
      const [path, hash] = url.split("#");
      const target = "dist/" + (path || file);
      assert.ok(existsSync(target), target);
      if (hash) assert.ok(read(target).includes('id="' + hash + '"'), url);
    }
  });
