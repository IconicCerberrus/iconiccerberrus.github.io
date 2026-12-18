import {
  cpSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { pathToFileURL } from "node:url";
import Handlebars from "handlebars";

const read = (path) => readFileSync("src/" + path, "utf8");
const content = (name) => JSON.parse(read("content/" + name + ".json"));
const home = (lang) => (lang === "fa" ? "fa.html" : "index.html");

export function build() {
  const templates = Handlebars.create();
  for (const file of readdirSync("src/templates")) {
    if (file.endsWith(".hbs"))
      templates.registerPartial(file.slice(0, -4), read("templates/" + file));
  }
  const render = templates.compile(read("templates/layout.hbs"), {
    strict: true,
  });
  const projects = content("projects");
  if (
    !projects.length ||
    new Set(projects.map((p) => p.id)).size !== projects.length
  )
    throw Error("Expected unique project IDs");
  for (const { id, url } of projects) {
    if (
      !/^[a-z0-9-]+$/.test(id) ||
      !existsSync("src/assets/images/" + id + ".jpg")
    )
      throw Error("Invalid project or missing preview: " + id);
    if (url === "#sample" && !existsSync("src/assets/demos/" + id + ".js"))
      throw Error("Missing demo: " + id);
  }
  cpSync("src/public", "dist", { recursive: true });
  cpSync("src/assets", "dist/assets", { recursive: true });
  for (const lang of ["en", "fa"]) {
    const ui = content(lang),
      courses = content("courses-" + lang);
    const other = lang === "en" ? "fa" : "en";
    const cards = projects.map((p) => ({
      ...p,
      ...p[lang],
      href: p.id + "-" + lang + ".html",
      demo: p.url === "#sample",
    }));
    const shared = {
      parts: content("formula"),
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      ui,
      other,
      home: home(lang),
      pdf: "Bardiya-Amiri-" + lang.toUpperCase() + ".pdf",
      count: new Intl.NumberFormat(lang, {
        minimumIntegerDigits: lang === "en" ? 2 : 1,
      }).format(cards.length),
      cards,
    };
    const page = (file, data) =>
      writeFileSync(
        "dist/" + file,
        render({ ...shared, ...data, hasDemo: Boolean(data.project?.demo) }),
      );
    page(home(lang), {
      title: ui.title,
      alternate: home(other),
      project: null,
    });
    cards.forEach((project, index) =>
      page(project.href, {
        title: project.name + " — " + ui.name,
        alternate: project.id + "-" + other + ".html",
        project,
        next: cards[(index + 1) % cards.length],
        courses,
        categories: [...new Set(courses.map((c) => c.category))],
      }),
    );
  }
  console.log("Built " + 2 * (projects.length + 1) + " pages");
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) build();
