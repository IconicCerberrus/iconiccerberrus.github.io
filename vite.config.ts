import { defineConfig } from "vite";
import { pages } from "./src/content/site";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith("/three.core.js")) return "three-core";
        },
      },
    },
  },
  plugins: [
    {
      name: "portfolio-pages",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const path = req.url?.split("?")[0].slice(1);
          if (path && pages.includes(path)) req.url = "/index.html";
          next();
        });
      },
    },
  ],
});
