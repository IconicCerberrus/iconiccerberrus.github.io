import projects from "./projects.json";
export { projects };
export type Project = (typeof projects)[number];
export const doors = [
  {
    name: "Work",
    file: "work.html",
    description: "Seven selected projects",
    color: "#629bff",
  },
  {
    name: "Skills",
    file: "skills.html",
    description: "Tools and techniques",
    color: "#b098ff",
  },
  {
    name: "Playground",
    file: "playground.html",
    description: "Three interactive demos",
    color: "#66d9b0",
  },
  {
    name: "About",
    file: "about.html",
    description: "My path and education",
    color: "#ff905c",
  },
];
export const route = (p: Project) => p.id + "-en.html";
export const pages = [
  "index.html",
  ...doors.map((d) => d.file),
  ...projects.map(route),
];
export const title = (file: string) =>
  projects.find((p) => route(p) === file)?.name ??
  doors.find((d) => d.file === file)?.name ??
  "Frontend Developer";
export const email = "iconiccerberus@gmail.com";
export const experience = [
  [
    "2026",
    "Freelance",
    "Frontend Developer",
    "Autumn 2026 – Present",
    "I work with a four-person team on Ampreply’s search and outreach tools. I also designed and launched Nylonium’s 147-page product catalogue independently.",
  ],
  [
    "2026",
    "Fara",
    "Web Developer",
    "Spring 2026 – Present",
    "I build dashboards and multilingual sites, connect React interfaces to WordPress and Strapi, and contribute to API and database work on InnoGen.",
  ],
  [
    "2025",
    "Maat Holding",
    "Frontend Intern",
    "Spring – Autumn 2025",
    "I built responsive Vue components, integrated REST APIs and collaborated with the team through Git.",
  ],
  [
    "2024",
    "Hami Mohajer",
    "Administrative Assistant",
    "Late 2024 – Early 2025",
    "I prepared course materials and assessments, helped record classes and provided technical support to learners.",
  ],
  [
    "2024",
    "Islamic Azad University",
    "BSc in Civil Engineering",
    "2024 – Present",
    "Science and Research Branch, Tehran. Currently studying civil engineering alongside web development.",
  ],
];
export const skills = [
  [
    "Core",
    "Frontend development",
    "React, TypeScript, JavaScript, Next.js, Vite, React Router",
    "Building reusable interfaces, routing between views and loading features on demand.",
    ["ampreply", "innogen", "nylonium"],
  ],
  [
    "Core",
    "UI implementation",
    "HTML5, CSS3, Tailwind CSS, Bootstrap, Figma MCP",
    "Translating designs into responsive layouts, including right-to-left and multilingual interfaces.",
    ["innotech", "inlearn"],
  ],
  [
    "Experienced",
    "APIs & state",
    "REST APIs, TanStack Query, Zustand, Axios, Fetch",
    "Keeping views in sync when data changes and handling loading and failure states.",
    ["recipe", "innogen"],
  ],
  [
    "Experienced",
    "Testing",
    "Vitest, Testing Library, Playwright, ESLint",
    "Checking individual components, complete user journeys and responsive forms.",
    ["recipe"],
  ],
  [
    "Experienced",
    "Content & delivery",
    "WordPress, Strapi, Git, GitHub Actions, Docker, Nginx",
    "Connecting headless content to pages, automating builds and configuring server routing.",
    ["innotech", "inlearn", "innogen"],
  ],
  [
    "Experienced",
    "Interactive web",
    "Three.js, React Three Fiber, WebGL",
    "Coordinating navigation, loading and scrolling with an existing 3D scene.",
    ["fara"],
  ],
  [
    "Experienced",
    "Vue ecosystem",
    "Vue.js, Vue Router, Composition API, Pinia",
    "Component development and shared state during my internship at Maat Holding.",
    [],
  ],
  [
    "Foundational",
    "Backend & databases",
    "Node.js, Express, MongoDB, Zod",
    "Working with endpoints, validation and database records on InnoGen.",
    ["innogen"],
  ],
] as const;
