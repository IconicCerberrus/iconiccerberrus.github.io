import { useState, useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, MapPin } from "lucide-react";
import { experience, projects, route } from "../content/site";
import { Doors } from "./Doors";
const roles = [
  "Frontend Developer",
  "React Developer",
  "Creative Developer",
  "Web Developer",
];
function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      3800,
    );
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        if (
          e.pointerType === "mouse" &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          art.current?.style.setProperty(
            "--shift",
            (e.clientX / innerWidth - 0.5) * 16 + "px",
          );
      }}
    >
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="place">
            <MapPin size={15} /> Tehran, Iran
          </div>
          <h1>
            Hi, I’m{" "}
            <strong>
              Bardiya<span>.</span>
            </strong>
          </h1>
          <div className="role">
            I’m a{" "}
            <button
              className="paper"
              aria-label={
                roles[index] +
                (paused
                  ? ". Resume rotating titles"
                  : ". Pause rotating titles")
              }
              onClick={() => setPaused(!paused)}
            >
              <span key={index}>{roles[index]}</span>
            </button>
          </div>
          <p>
            I build dashboards, learning platforms and interactive websites with
            React and TypeScript.
          </p>
          <div className="cta">
            <a className="primary" href="work.html">
              Explore work <ArrowUpRight size={20} />
            </a>
            <a href="#contact" className="textlink">
              Get in touch <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="portrait" ref={art}>
          <div className="halo" />
          <div className="orbit" />
          <div className="orbit second" />
          <img
            src="/images/bardiya.webp"
            srcSet="/images/bardiya-704.webp 704w, /images/bardiya.webp 1122w"
            sizes="(max-width: 740px) min(90vw, 415px), min(42vw, 630px)"
            alt="Bardiya Amiri"
            fetchPriority="high"
          />
          <svg className="sparkles" viewBox="0 0 480 500" aria-hidden="true">
            <path
              fill="var(--pink)"
              d="M383 88q2 25 21 27-19 2-21 27-2-25-21-27 19-2 21-27"
            />
            <path
              fill="var(--blue)"
              d="M410 72q1 14 12 16-11 2-12 16-2-14-13-16 11-2 13-16M56 293q2 21 17 23-15 2-17 23-2-21-17-23 15-2 17-23"
            />
            <path
              stroke="var(--pink)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              d="M103 87l-8-27m-6 39L65 82m17 36-22-2"
            />
          </svg>
          <span className="signature" aria-hidden="true">
            Bardiya Amiri
            <svg viewBox="0 0 200 30" aria-hidden="true">
              <path
                d="M5 22Q95 0 194 11Q110 11 57 25"
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
              />
            </svg>
          </span>
        </div>
        <a className="scroll" href="#doors">
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
export function Timeline() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      let index = 0;
      Array.from(list.current!.children).forEach((el, i) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.54) index = i;
      });
      setActive(index);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const year = experience[active][0];
  return (
    <section className="wrap timeline section" id="experience">
      <div className="year" data-period={year}>
        <div className="eyebrow">Experience & education</div>
        <h2>Let’s go back in time.</h2>
        <div className="digits" aria-hidden="true">
          {year.split("").map((d, i) => (
            <span key={i + "-" + d}>{d}</span>
          ))}
        </div>
      </div>
      <div ref={list}>
        {experience.map(([year, company, title, dates, detail], i) => (
          <article key={company} className={i === active ? "active" : ""}>
            <small>{dates}</small>
            <h3>{title}</h3>
            <b>{company}</b>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <section className="wrap section selected">
        <div className="section-head">
          <h2>
            Selected work<span>.</span>
          </h2>
          <a href="work.html" className="textlink">
            All projects <ArrowUpRight />
          </a>
        </div>
        <div className="featured">
          {[projects[0], projects[6], projects[1]].map((p) => (
            <a key={p.id} href={route(p)}>
              <div className="shot" style={{ background: p.color }}>
                <img
                  src={"/images/" + p.id + ".jpg"}
                  alt={p.alt}
                  loading="lazy"
                />
              </div>
              <h3>
                {p.name} <ArrowUpRight />
              </h3>
              <p>{p.category}</p>
            </a>
          ))}
        </div>
      </section>
      <Timeline />
    </>
  );
}
