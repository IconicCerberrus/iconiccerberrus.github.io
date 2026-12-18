import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ArrowRight, Plus, Minus } from "lucide-react";
import { projects, route, type Project, skills } from "../content/site";
import { Demo } from "./Demos";
import { Timeline } from "./Home";
function Intro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="page-intro">
      <a className="textlink back" href="/#doors">
        <ArrowLeft size={17} /> Back to doors
      </a>
      <h1>
        {title}
        <span>.</span>
      </h1>
      <p>{subtitle}</p>
    </div>
  );
}
function Stack({ project }: { project: Project }) {
  return (
    <div className="stack">
      {project.stack.split(" · ").map((s) => (
        <span key={s}>{s}</span>
      ))}
    </div>
  );
}
function Monitor({ project: p }: { project: Project }) {
  return (
    <div
      className="monitor"
      style={{ "--tone": p.color } as React.CSSProperties}
    >
      <img src={"/images/" + p.id + ".jpg"} alt={p.alt} loading="lazy" />
      <div />
    </div>
  );
}
export function Work() {
  return (
    <div className="wrap inner">
      <Intro
        title="Selected work"
        subtitle="Seven projects across enterprise software, education and the interactive web."
      />
      {projects.map((p, i) => (
        <a key={p.id} href={route(p)} className="project">
          <div>
            <div className="eyebrow">
              0{i + 1} / 07 · {p.category}
            </div>
            <h2>{p.name}</h2>
            <p>{p.summary}</p>
            <Stack project={p} />
            <span className="textlink">
              View project <ArrowUpRight />
            </span>
          </div>
          <Monitor project={p} />
        </a>
      ))}
    </div>
  );
}
export function CaseStudy({ project: p }: { project: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap inner case">
      <a href="work.html" className="textlink back">
        <ArrowLeft size={17} /> All projects
      </a>
      <div className="eyebrow">{p.category}</div>
      <h1>
        {p.name}
        <span>.</span>
      </h1>
      <p>{p.summary}</p>
      <Stack project={p} />
      <a href={p.url} className="primary">
        {p.action}
      </a>
      <div className="case-img" style={{ background: p.color }}>
        <img src={"/images/" + p.id + ".jpg"} alt={p.alt} />
      </div>
      <div className="story">
        <aside>
          <small>Organisation</small>
          <h3>{p.client}</h3>
          <small>My role</small>
          <h3>{p.role}</h3>
          {p.id === "inlearn" && (
            <a href="https://innotech.global/inlearn" className="textlink">
              Visit website <ArrowUpRight size={17} />
            </a>
          )}
        </aside>
        <div className="copy">
          <h2>{p.headline}</h2>
          <p>{p.contribution}</p>
          <p>{p.detail}</p>
          {p.demoTitle && (
            <section id="sample">
              <h2>{p.demoTitle}</h2>
              <p>{p.instructions}</p>
              <Demo id={p.id} />
            </section>
          )}
        </div>
      </div>
      <a className="textlink" href={route(next)}>
        Next · {next.name} <ArrowRight />
      </a>
    </article>
  );
}
function SkillGroup({
  group,
  index,
}: {
  group: (typeof skills)[number];
  index: number;
}) {
  const [level, title, tools, body, ids] = group;
  const [tool, choose] = useState("");
  const related = projects.filter((p) =>
    tool ? p.stack.split(" · ").includes(tool) : ids.some((id) => id === p.id),
  );
  return (
    <details open={index === 0}>
      <summary>
        <small>{level}</small>
        <h3>{title}</h3>
        <Plus />
        <Minus />
      </summary>
      <p>{body}</p>
      <div className="stack">
        {tools.split(", ").map((name) => {
          const matches = projects.some((p) =>
            p.stack.split(" · ").includes(name),
          );
          return matches ? (
            <button
              key={name}
              onClick={() => choose(tool === name ? "" : name)}
              aria-pressed={tool === name}
            >
              {name}
            </button>
          ) : (
            <span key={name}>{name}</span>
          );
        })}
      </div>
      <div className="filters" aria-live="polite">
        {tool && <small>Projects using {tool}</small>}
        {related.map((p) => (
          <a key={p.id} href={route(p)} className="textlink">
            {p.name}
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
    </details>
  );
}
export function Skills() {
  return (
    <div className="wrap inner">
      <Intro
        title="Skills"
        subtitle="Open a discipline to see the tools I use and where I’ve applied them."
      />
      {skills.map((group, index) => (
        <SkillGroup key={group[1]} group={group} index={index} />
      ))}
    </div>
  );
}
export function Playground() {
  const demos = projects.filter((p) => p.demoTitle);
  const [p, select] = useState(demos[0]);
  return (
    <div className="wrap inner">
      <Intro
        title="Playground"
        subtitle="Try three small interfaces with sample data. Your changes stay in this tab and reset on reload."
      />
      <div className="lab">
        <div>
          <div className="filters">
            {demos.map((d) => (
              <button
                key={d.id}
                aria-pressed={p.id === d.id}
                onClick={() => select(d)}
              >
                {d.name}
              </button>
            ))}
          </div>
          <h2>{p.demoTitle}</h2>
          <p>{p.instructions?.split(". ")[0]}.</p>
          <a href={route(p)} className="textlink">
            View {p.name} <ArrowUpRight />
          </a>
        </div>
        <Demo key={p.id} id={p.id} />
      </div>
    </div>
  );
}
export function About() {
  return (
    <>
      <div className="wrap inner about">
        <Intro
          title="About me"
          subtitle="I’m Bardiya Amiri, a frontend developer based in Tehran. I build interfaces in React and TypeScript while studying civil engineering."
        />
        <div className="bio">
          <img src="/images/bardiya.webp" alt="Bardiya Amiri" />
          <div>
            <h3>How I work</h3>
            <p>
              I turn designs into responsive interfaces, connect them to real
              data and test the journeys people rely on. My work ranges from
              proposal reviews and industrial catalogues to course discovery and
              interactive 3D navigation.
            </p>
            <h3>Training</h3>
            <p>Tehran Institute of Technology · Saadat Abad</p>
            <ul>
              <li>Web Design with HTML5 and CSS3 · 2024</li>
              <li>Python Programming · 2024</li>
              <li>Introduction to Algorithms and Programming · 2023</li>
            </ul>
            <h3>English proficiency</h3>
            {[
              "Reading · Advanced",
              "Writing · Advanced",
              "Listening · Upper-intermediate",
              "Speaking · Intermediate",
            ].map((s) => (
              <div key={s} className="row">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Timeline />
    </>
  );
}
