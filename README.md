# Bardiya Amiri · Portfolio

English portfolio built with React, TypeScript, Vite and Three.js. The default theme is dark. Theme selection is stored locally.

## Development

Use Node.js 22.14 or newer. From PowerShell run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local site](http://127.0.0.1:8080/). Vite serves the English page routes in development. Run `npm.cmd test` to type-check, build, prerender and verify the site. Run `npm.cmd run format` to format source files.

## Editing

- Update project content in `src/content/projects.json`. IDs map to image names and the existing English URLs. Keep the IDs stable.
- Edit the timeline, skills and door destinations in `src/content/site.ts`. Sample data lives beside it.
- Layout and contact details live in `src/App.tsx`. See `src/components` for the individual views, demos and WebGL scene.
- Store the English CV and public images in `public`. The original files in Downloads are independent of this folder.
- Each route is prerendered by `scripts/render.tsx`. The browser hydrates the HTML and loads Three.js near the doors. CSS provides a fallback when a WebGL context is unavailable.
- The demo state resets on navigation or reload. The site has no backend.

## Publishing

The Pages workflow tests pull requests. A push to main publishes the generated `dist` directory. Preview a production build locally with `npm.cmd exec -- vite preview`.
