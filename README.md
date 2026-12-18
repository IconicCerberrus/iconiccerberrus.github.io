# Bardiya Amiri · Portfolio

A bilingual static portfolio. Node.js builds English and Persian pages from Handlebars templates. Only interactive demos load browser JavaScript.

## Local development

Use Node.js 22.14 or newer. From the repository root in PowerShell run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [English](http://127.0.0.1:8080/) or [فارسی](http://127.0.0.1:8080/fa.html). Edits under `src/` trigger a rebuild. Refresh the browser to see changes. Restart the server after changing build scripts.

## Editing the site

- Edit `src/content/projects.json` for the project order, stack, links and both translations. Keep existing IDs stable to preserve URLs. Each ID needs a matching JPG under `src/assets/images/`.
- Edit `src/content/en.json` and `fa.json` for interface text. Course IDs must match across the two course files.
- Shared layout, home, project and demo markup live under `src/templates/`. A project with URL `#sample` needs a template and a JavaScript module named after its ID.
- Styles, fonts and demo modules live under `src/assets/`. The PDFs in `src/public/` retain their original public URLs.
- Run `npm.cmd test` to build and check page links, assets, language direction and demo anchors. Run `npm.cmd run format` to format CSS, JSON and JavaScript.

## Publishing

`npm.cmd run build` writes the static site to `dist/`. This folder is generated and ignored by Git.

Before merging this migration to main, select **GitHub Actions** in **Settings → Pages → Build and deployment → Source**. The previous branch-root publishing configuration cannot build the templates. The Pages workflow tests pull requests and publishes the built directory from main.
