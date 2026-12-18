import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/caveat/latin-500.css";
import "./styles/base.css";
import "./styles/home.css";
import "./styles/pages.css";
import App from "./App";
import { title } from "./content/site";
const root = document.getElementById("root")!;
const file = location.pathname.slice(1) || "index.html";
const app = <App file={file} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else {
  document.title = "Bardiya Amiri — " + title(file);
  createRoot(root).render(app);
}
