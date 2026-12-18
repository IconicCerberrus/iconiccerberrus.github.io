import { readFileSync, writeFileSync } from "node:fs";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import App from "../src/App";
import { pages, title, projects, route } from "../src/content/site";

const shell = readFileSync("dist/index.html", "utf8");
const origin = "https://iconiccerberrus.github.io/";
const canonical = (file: string) =>
  origin + (file === "index.html" ? "" : file);
for (const file of pages) {
  const body = renderToString(<App file={file} />);
  const project = projects.find((p) => route(p) === file);
  const description =
    project?.summary ??
    (file === "index.html"
      ? "Explore my React and TypeScript work, from dashboards to interactive websites."
      : title(file) + " by Bardiya Amiri, frontend developer based in Tehran.");
  const heading = "Bardiya Amiri — " + title(file);
  const meta = renderToStaticMarkup(
    <>
      <title>{heading}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical(file)} />
      <meta property="og:title" content={heading} />
      <meta property="og:description" content={description} />
      <meta
        property="og:image"
        content={
          origin + "images/" + (project ? project.id + ".jpg" : "bardiya.webp")
        }
      />
    </>,
  );
  const html = shell
    .replace(/<meta\s+name="description"[^>]+>/, "")
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + body + "</div>",
    );
  writeFileSync("dist/" + file, html);
}
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map((file) => "<url><loc>" + canonical(file) + "</loc></url>")
      .join("") +
    "</urlset>",
);
