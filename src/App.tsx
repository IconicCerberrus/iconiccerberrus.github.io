import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Copy,
  Check,
} from "lucide-react";
import { doors, email, projects, route } from "./content/site";
import { Home } from "./components/Home";
import { Work, CaseStudy, Skills, Playground, About } from "./components/Pages";

function Header({ file }: { file: string }) {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [onTimeline, setOnTimeline] = useState(false);
  useEffect(() => {
    const section = document.getElementById("experience");
    if (!section) return;
    const observe = new IntersectionObserver(
      ([entry]) => setOnTimeline(entry.isIntersecting),
      { rootMargin: "-25% 0px -35% 0px" },
    );
    observe.observe(section);
    return () => observe.disconnect();
  }, []);
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest("header"))
        setOpen(false);
    };
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, []);
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
  const current = onTimeline
    ? "index.html#experience"
    : file.endsWith("-en.html")
      ? "work.html"
      : file;
  return (
    <header>
      <div className="wrap header">
        <a href="/" className="logo" aria-label="Bardiya Amiri home">
          BA<span>.</span>
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {[
            ["Home", "index.html"],
            ...doors.map((d) => [d.name, d.file]),
            ["Experience", "index.html#experience"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={
                file === "index.html" && href.includes("#")
                  ? "#experience"
                  : href
              }
              aria-current={current === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="theme"
            onClick={toggle}
            aria-label={"Switch to " + (light ? "dark" : "light") + " mode"}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="cv" href="/Bardiya-Amiri-EN.pdf" download>
            Download CV <Download size={16} />
          </a>
          <button
            aria-controls="nav"
            aria-expanded={open}
            aria-label="Menu"
            className="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email", email);
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="eyebrow">Contact</div>
        <h2>
          Got a project?
          <br />
          <em>Let’s build it together.</em>
        </h2>
        <div className="mail">
          <a href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
          <button aria-label={copied ? "Copied" : "Copy email"} onClick={copy}>
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="bottom">
          <span>© Bardiya Amiri</span>
          <a href="https://github.com/IconicCerberrus">GitHub ↗</a>
          <a href="https://t.me/iconiccerberus">Telegram ↗</a>
          <a href="tel:+989193092043">Phone ↗</a>
          <a href="#top" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function App({ file }: { file: string }) {
  const project = projects.find((p) => route(p) === file);
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header file={file} />
      <main id="main">
        {project ? (
          <CaseStudy project={project} />
        ) : file === "work.html" ? (
          <Work />
        ) : file === "skills.html" ? (
          <Skills />
        ) : file === "about.html" ? (
          <About />
        ) : file === "playground.html" ? (
          <Playground />
        ) : (
          <Home />
        )}
      </main>
      <Contact />
    </div>
  );
}
