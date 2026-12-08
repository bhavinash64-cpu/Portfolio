import monolith from "@/assets/hero-monolith.jpg";
import hostelxThumb from "@/assets/thumbnails/hostelx.webp";
import careerpilotxThumb from "@/assets/thumbnails/careerpilotx.webp";
import nimbusThumb from "@/assets/thumbnails/nimbus-os.webp";
import cubexThumb from "@/assets/thumbnails/cubex.webp";
import invitelyxThumb from "@/assets/thumbnails/invitelyx.webp";
import strangerThumb from "@/assets/stranger-things/hero-bikes.png";

export const images = { monolith };

export const linkedin = "https://www.linkedin.com/in/bhavinash-vemuluri-a37536287";
export const github = "https://github.com/bhavinash64-cpu";

export type TechGroupName =
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "AUTHENTICATION"
  | "AI / APIS"
  | "INFRASTRUCTURE / HOSTING"
  | "TOOLS / DESIGN";

export type TechGroup = {
  group: TechGroupName;
  items: string[];
};

export type Project = {
  slug: string;
  title: string;
  discipline: "Software" | "Games" | "Figma";
  summary: string;
  mark: string;
  visual: string;
  body: string[];
  status: string;
  tags: string[];
  techGroups?: TechGroup[];
  overview?: string;
  problem?: string;
  purpose?: string;
  features?: string[];
  architecture?: string;
  designApproach?: string;
  challenges?: string;
  repository?: string;
  website?: string;
  prototypeRoute?: "/stranger-things";
  thumbnail?: { url: string; alt: string };
  screenshot?: { url: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "hostelx",
    title: "HostelX",
    discipline: "Software",
    mark: "HX",
    visual: "hostel",
    status: "In development (Private repo)",
    summary: "A student hostel and accommodation management platform.",
    tags: ["React", "React Router", "Vite", "Node.js", "Express"],
    techGroups: [
      { group: "FRONTEND", items: ["React", "React Router", "Vite"] },
      { group: "BACKEND", items: ["Node.js", "Express", "CORS"] },
    ],
    overview:
      "HostelX is designed as a connected digital platform for student hostels, bringing resident records, room operations, notices, and admin workflows into one interface.",
    problem:
      "Many student hostels still rely on manual registers, disconnected spreadsheets, and informal messaging groups for complaints, attendance, and room allocation.",
    purpose:
      "Replace fragmented manual processes with dedicated Student and Admin portals in a unified web application.",
    features: [
      "Student portal modules documented for complaints, attendance, notices, and room details",
      "Admin portal workflows planned for room allocation, fee tracking, visitor logs, and reporting",
      "Separate React web frontend and Express backend structure inside HostelX Web",
    ],
    architecture:
      "Structured with a React + React Router + Vite frontend paired with a Node.js + Express API service.",
    designApproach:
      "Clean, approachable administrative dashboards structured around quick daily scanning for residents, rooms, and pending requests.",
    challenges:
      "The repository is currently private and the preview deployment is offline; full live backend integration remains in progress.",
    thumbnail: {
      url: hostelxThumb,
      alt: "HostelX — The Complete Hostel Management System thumbnail",
    },
    body: [],
  },
  {
    slug: "careerpilotx",
    title: "CareerPilotX",
    discipline: "Software",
    mark: "CP",
    visual: "career",
    status: "Live prototype",
    summary: "An AI-powered career assistant and resume platform.",
    repository: "https://github.com/bhavinash64-cpu/CareerPilotX",
    website: "https://career-pilot-x.vercel.app",
    tags: ["JavaScript", "HTML / CSS", "NVIDIA NIM", "Firebase", "Supabase", "Vercel"],
    techGroups: [
      { group: "FRONTEND", items: ["JavaScript", "HTML", "CSS"] },
      { group: "DATABASE", items: ["Firebase", "Supabase"] },
      { group: "AUTHENTICATION", items: ["Firebase Auth"] },
      { group: "AI / APIS", items: ["NVIDIA Nemotron", "NVIDIA FLUX.1-dev", "OpenRouter"] },
      { group: "INFRASTRUCTURE / HOSTING", items: ["Vercel", "Stripe Config"] },
    ],
    overview:
      "Built as an AMD AI Hackathon submission, CareerPilotX brings resume building, skill-gap analysis, cover letter generation, and career roadmap planning into a single web platform.",
    problem:
      "Students and early-career job seekers often jump between separate tools to format resumes, tailor cover letters, and figure out missing technical skills.",
    purpose:
      "Provide an integrated placement-preparation and AI career toolkit accessible directly in the browser.",
    features: [
      "Resume Builder with live preview and export workflows",
      "AI Resume Roast, Skill Gap Analysis, Cover Letter, and Email generators",
      "Career GPS visual roadmap concept and real-time AI career coach",
    ],
    architecture:
      "Client-driven JavaScript, HTML, and CSS application with dedicated modular configuration scripts for AI tools, Firebase, Supabase, and Stripe, hosted on Vercel.",
    designApproach:
      "Interactive placement-preparation hub featuring guided tool navigation, clear hierarchy, and a 3D tour preview.",
    challenges:
      "Coordinating multiple external AI and backend service configurations reliably across client-side modules; multi-provider fallback logic was documented in the repository.",
    thumbnail: {
      url: careerpilotxThumb,
      alt: "CareerPilotX — Your AI Career Assistant thumbnail",
    },
    body: [
      "The public repository contains a JavaScript, HTML and CSS career platform. Its documentation describes tools for resume building, skill-gap analysis, cover letters and career guidance.",
      "The linked public website presents a placement-preparation experience, with learning, interview practice, resume analysis and a 3D tour.",
    ],
  },
  {
    slug: "nimbus-os",
    title: "Nimbus OS / Cloud OS",
    discipline: "Software",
    mark: "N",
    visual: "nimbus",
    status: "Active architecture build (Private repo)",
    summary: "An AI-native cloud operating system and workspace concept.",
    tags: ["React 19", "TypeScript", "Tailwind v4", "Fastify", "PostgreSQL", "Docker"],
    techGroups: [
      { group: "FRONTEND", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4"] },
      { group: "BACKEND", items: ["Node.js", "Fastify", "Zod"] },
      { group: "DATABASE", items: ["PostgreSQL"] },
      { group: "INFRASTRUCTURE / HOSTING", items: ["Docker", "pnpm"] },
      { group: "TOOLS / DESIGN", items: ["Lucide Icons"] },
    ],
    overview:
      "Nimbus Cloud OS explores a browser-operated cloud desktop computer uniting workspace management, an architecture HUD, and AI-assisted developer utilities.",
    problem:
      "Modern cloud workspaces scatter files, sandboxes, AI assistants, and system controls across disconnected browser tabs.",
    purpose:
      "Prototype a cohesive, desktop-inspired browser OS shell backed by structured runtime and workspace services.",
    features: [
      "Cloud Desktop Shell with Mission Control, Control Center, Dynamic Island, and Quick-Look modules",
      "Modular Fastify backend separating workspace engine, runtime scheduler, and screen renderer services",
      "Typed request validation with Zod and cookie-based session handling",
    ],
    architecture:
      "React 19 + TypeScript + Vite frontend paired with a Node.js + Fastify + PostgreSQL backend architecture and Docker container setup.",
    designApproach:
      "Crisp windowing, keyboard-centric shortcuts, and layered glass-inspired desktop ergonomics kept legible and responsive.",
    challenges:
      "Preserving native-resolution UI frames while migrating desktop interactions into modular React components.",
    thumbnail: {
      url: nimbusThumb,
      alt: "Nimbus OS — Your AI-Native Cloud OS thumbnail",
    },
    body: [],
  },
  {
    slug: "cubex",
    title: "CubeX",
    discipline: "Games",
    mark: "CX",
    visual: "cube",
    status: "Concept & platform design",
    summary: "A cube puzzle and algorithm-based game project.",
    tags: ["Puzzle Mechanics", "Algorithms", "Game UI"],
    overview:
      "CubeX is a game and interactive learning concept centered around twisty cube puzzles, pattern recognition, and step-by-step algorithm mastery.",
    problem:
      "Learning cube-solving algorithms from static notation sheets is slow and abstract for beginners.",
    purpose:
      "Combine structured algorithm practice, solve tracking, and playful competition into a dedicated cube-learning game experience.",
    features: [
      "Guided algorithm learning paths",
      "Interactive practice and timed solve modes",
      "Progress tracking concepts",
    ],
    designApproach:
      "High-clarity visual cues and friendly mascot-led onboarding designed to make spatial algorithms approachable.",
    challenges:
      "A matching public repository and playable build have not yet been published; current work covers visual concepting and game-flow design.",
    thumbnail: {
      url: cubexThumb,
      alt: "CubeX — The Ultimate Cube Learning Platform thumbnail",
    },
    body: [],
  },
  {
    slug: "3d-game-development",
    title: "3D Game Development",
    discipline: "Games",
    mark: "3D",
    visual: "dimension",
    status: "Ongoing exploration",
    summary: "Experiments and projects involving 3D game development.",
    tags: ["3D Spatial Design", "Gameplay Prototypes", "Interactive Worlds"],
    overview:
      "A collection of personal experiments exploring 3D environments, camera movement, spatial layout, and real-time player interaction.",
    purpose:
      "Build hands-on intuition for 3D space, lighting, physics, and interactive scene composition.",
    challenges: "Repository source files and playable builds are not yet publicly published.",
    body: [],
  },
  {
    slug: "horror-game",
    title: "Horror Game",
    discipline: "Games",
    mark: "HG",
    visual: "horror",
    status: "Concept & prototype",
    summary: "A horror-themed game development project.",
    tags: ["Atmosphere", "Level Pacing", "Sound & Lighting"],
    overview:
      "An atmospheric horror game project exploring tension, dark environmental lighting, and suspense-driven level pacing.",
    purpose:
      "Explore how minimal lighting, audio cues, and spatial uncertainty create memorable interactive tension.",
    challenges: "Playable builds and public repository assets have not yet been released.",
    body: [],
  },
  {
    slug: "other-game-projects",
    title: "Other Game Projects",
    discipline: "Games",
    mark: "GP",
    visual: "games",
    status: "Personal archive",
    summary: "Other personal game-development work.",
    tags: ["Game Mechanics", "Prototyping", "Creative Tech"],
    overview:
      "Smaller personal prototypes and gameplay experiments testing mechanics, controls, and interactive visual ideas.",
    challenges: "Individual builds and source repositories are kept offline for now.",
    body: [],
  },
  {
    slug: "pcis",
    title: "Police Communication Inventory System",
    discipline: "Software",
    mark: "PCIS",
    visual: "pcis",
    status: "Concept & system design",
    summary: "A police communication and inventory management project.",
    tags: ["Inventory Tracking", "Communication Logs", "Operations"],
    overview:
      "A structured management concept focused on tracking communication hardware, assignment logs, and inventory status across units.",
    purpose:
      "Improve accountability and speed when logging equipment issue, return, and maintenance.",
    challenges: "Public source code and live screenshots are not yet available for this project.",
    body: [],
  },
  {
    slug: "invitelyx",
    title: "Invitelyx",
    discipline: "Software",
    mark: "IX",
    visual: "invite",
    status: "Live storefront",
    summary: "A digital wedding invitation project.",
    website: "https://invitely-x.vercel.app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Lenis", "Supabase"],
    techGroups: [
      { group: "FRONTEND", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { group: "DATABASE", items: ["Supabase"] },
      { group: "INFRASTRUCTURE / HOSTING", items: ["Vercel"] },
      {
        group: "TOOLS / DESIGN",
        items: ["Framer Motion", "GSAP", "Lenis", "React Hook Form", "Zod"],
      },
    ],
    overview:
      "Invitelyx (Vivaha) is a digital wedding invitation platform and template storefront enabling customizable, motion-rich wedding websites.",
    problem:
      "Traditional digital invites are often static PDFs or generic forms that lack atmosphere, personalization, and interactive RSVP flows.",
    purpose:
      "Deliver editorial, Awwwards-inspired invitation templates that couples can configure from a single typed data structure and share instantly.",
    features: [
      "Filterable storefront catalog and flagship 'Eternal' config-driven invitation template",
      "Choreographed scroll animations combining Lenis, GSAP, and Framer Motion",
      "Mock-safe RSVP and guest wishes flows with Supabase / React Hook Form + Zod validation",
    ],
    architecture:
      "Built with Next.js, TypeScript, and Tailwind CSS using typed config-driven templates and modular form/database integration, deployed on Vercel.",
    designApproach:
      "Editorial serif typography, warm ceremonial palettes, and restrained floating motion designed to feel bespoke rather than templated.",
    challenges:
      "Synchronizing Lenis smooth scroll with GSAP and Framer Motion sequences while maintaining zero-key mock fallbacks and reduced-motion support.",
    thumbnail: {
      url: invitelyxThumb,
      alt: "InvitelyX — Create Beautiful Digital Invitations thumbnail",
    },
    body: [],
  },
  {
    slug: "stranger-things",
    title: "Stranger Things",
    discipline: "Figma",
    mark: "ST",
    visual: "stranger",
    status: "Interactive Figma-to-Code",
    prototypeRoute: "/stranger-things",
    summary: "A personal Figma UI/UX design exploration, not an official franchise product.",
    tags: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    techGroups: [
      { group: "TOOLS / DESIGN", items: ["Figma", "UI/UX Art Direction"] },
      { group: "FRONTEND", items: ["React", "TypeScript", "Tailwind CSS"] },
    ],
    overview:
      "A personal UI/UX design exploration inspired by Stranger Things, translated from a 20-frame Figma canvas into a working interactive React experience inside this portfolio.",
    purpose:
      "Practice atmospheric dark-mode art direction, multi-tab state navigation, and pixel-faithful Figma-to-code implementation.",
    features: [
      "Intro splash reveal and Hawkins Home hero section",
      "Seasons 1–5 interactive selector with episode breakdowns",
      "12 character dossiers and 4 Upside Down monster profiles",
    ],
    designApproach:
      "High-contrast crimson-and-obsidian editorial layouts paired with custom SVG masks and dramatic display typography.",
    thumbnail: {
      url: strangerThumb,
      alt: "Stranger Things — Hawkins UI/UX Figma design exploration",
    },
    body: [
      "Converted from the central 20-frame Figma design into an interactive React experience covering the intro splash screen, Home hero, series overview, Seasons 1–5 selector, 12 character dossiers and 4 Upside Down monster profiles.",
    ],
  },
  {
    slug: "transformers",
    title: "Transformers",
    discipline: "Figma",
    mark: "TF",
    visual: "transformers",
    status: "Figma exploration",
    summary: "A personal Figma UI/UX design exploration, not an official franchise product.",
    tags: ["Figma", "UI/UX Design", "Visual Concept"],
    techGroups: [{ group: "TOOLS / DESIGN", items: ["Figma"] }],
    overview:
      "A personal UI/UX visual concept exploration inspired by Transformers, focusing on bold mechanical geometry and contrast.",
    purpose:
      "Explore sharp industrial typography, grid tension, and futuristic interface framing in Figma.",
    challenges:
      "Original Figma frames have not yet been exported into this portfolio; the cover uses project-title artwork.",
    body: [],
  },
  {
    slug: "harry-potter",
    title: "Harry Potter",
    discipline: "Figma",
    mark: "HP",
    visual: "potter",
    status: "Figma exploration",
    summary: "A personal Figma UI/UX design exploration, not an official franchise product.",
    tags: ["Figma", "UI/UX Design", "Visual Concept"],
    techGroups: [{ group: "TOOLS / DESIGN", items: ["Figma"] }],
    overview:
      "A personal UI/UX visual concept exploration inspired by Harry Potter, focusing on archival typography and atmospheric layouts.",
    purpose:
      "Explore editorial serif framing, dark parchment palettes, and visual storytelling in Figma.",
    challenges:
      "Original Figma frames have not yet been exported into this portfolio; the cover uses project-title artwork.",
    body: [],
  },
];

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  status: string;
  summary: string;
  topics: string[];
};

export const certificates: Certificate[] = [
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic (Recorded Course)",
    category: "Artificial Intelligence",
    status: "Completed — recorded in personal portfolio (certificate file not uploaded)",
    summary:
      "Foundational course covering how to work effectively with Claude, structured prompting, and applying AI assistants to real workflows.",
    topics: ["Prompt engineering", "AI workflows", "Reasoning & iteration"],
  },
  {
    id: "kit-skill-hub",
    title: "KIT Skill Hub Course",
    issuer: "KIT Skill Hub — Hyderabad",
    category: "Technology & Applied Skills",
    status: "Completed — recorded in personal portfolio (certificate file not uploaded)",
    summary:
      "In-person skill development program completed in Hyderabad focused on building practical technical and problem-solving foundations.",
    topics: ["Software fundamentals", "Applied problem solving", "Hands-on practice"],
  },
  {
    id: "canva-ai-essentials",
    title: "Canva AI Essentials",
    issuer: "Canva",
    category: "AI & Visual Design",
    status: "Completed — recorded in personal portfolio (certificate file not uploaded)",
    summary:
      "Course exploring AI-assisted visual design workflows, rapid layout ideation, and creative content tools.",
    topics: ["AI design tools", "Visual storytelling", "Creative workflows"],
  },
];

export type StoryChapter = {
  number: string;
  title: string;
  era: string;
  narrative: string;
  motif: "spark" | "experiments" | "creative" | "ai" | "building";
};

export const curiosityStoryChapters: StoryChapter[] = [
  {
    number: "01",
    title: "The First Spark",
    era: "Mother’s encouragement · Grade 1 onwards",
    narrative:
      "Some of my earliest memories of learning are connected to my mother. From Grade 1 onwards, she encouraged me to stay curious and discover something new — turning questions into habits.",
    motif: "spark",
  },
  {
    number: "02",
    title: "First Experiments",
    era: "First line of code in Grade 1 · Photoshop in Grade 2",
    narrative:
      "That curiosity led me to write my very first line of code in Grade 1 and, soon after, to open Photoshop in Grade 2 — learning early on that logic and visuals belong side by side.",
    motif: "experiments",
  },
  {
    number: "03",
    title: "Beyond Code",
    era: "Premiere Pro · Figma in Grade 10",
    narrative:
      "As I grew older, my interests expanded beyond coding. I explored creative tools such as Premiere Pro and Figma — including designing in Figma during Grade 10 — discovering how technology and design come together to shape experiences.",
    motif: "creative",
  },
  {
    number: "04",
    title: "Discovering AI",
    era: "Summer after Grade 10 · Father’s motivation",
    narrative:
      "A major shift came during the summer holidays after Grade 10, when my interest in Artificial Intelligence grew much stronger. My father motivated me to explore this new field and helped me join a course — turning curiosity into a clear direction.",
    motif: "ai",
  },
  {
    number: "05",
    title: "Still Building",
    era: "Present · Projects & IIT/JEE preparation",
    narrative:
      "Today, I continue learning, experimenting with ideas, and building projects while preparing for IIT/JEE. My interests span software, AI, games, and design — and I am still discovering what I can build next.",
    motif: "building",
  },
];

export type Article = {
  slug: string;
  title: string;
  dek: string;
  section: string;
  readTime: string;
  contextLabel: string;
  body: { type: "p" | "h" | "quote"; text: string }[];
};

export const articles: Article[] = [
  {
    slug: "developer-designer-builder",
    title: "Developer. Designer. Builder.",
    dek: "A personal profile at the intersection of technology, design and creative exploration.",
    section: "Profile",
    readTime: "2 min read",
    contextLabel: "Personal profile",
    body: [
      {
        type: "p",
        text: "Bhavinash is a Grade 11 student based in Hyderabad, Telangana, India, actively exploring software development, UI/UX design and digital product development.",
      },
      { type: "h", text: "A direction, not a finish line" },
      {
        type: "p",
        text: "His long-term ambition is to become an AI Engineer and build meaningful technology products.",
      },
    ],
  },
  {
    slug: "learning-through-exploration",
    title: "Learning through exploration",
    dek: "Courses, AI learning and participation in the lablab.ai hackathon community.",
    section: "Learning",
    readTime: "2 min read",
    contextLabel: "Learning notes",
    body: [
      {
        type: "p",
        text: "Bhavinash’s learning includes Claude 101, a KIT Skill Hub course in Hyderabad and Canva AI Essentials.",
      },
      { type: "h", text: "Building alongside others" },
      {
        type: "p",
        text: "He has participated in 3–4 hackathons through lablab.ai. This portfolio records participation, without claiming awards or outcomes.",
      },
    ],
  },
  {
    slug: "beyond-the-interface",
    title: "Beyond the interface",
    dek: "3D games, visual design, football, piano and art.",
    section: "Interests",
    readTime: "2 min read",
    contextLabel: "Creative interests",
    body: [
      {
        type: "p",
        text: "Alongside artificial intelligence and software development, Bhavinash explores 3D and game development, creative technology, visual design and editing.",
      },
      { type: "p", text: "His interests also include football, piano and art." },
    ],
  },
];

export function portfolioMeta(title: string, description: string) {
  return [
    { title: `${title} — BHAVINASH®` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — BHAVINASH®` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function activeSection(path: string) {
  return path.startsWith("/work")
    ? "Work"
    : path.startsWith("/journal")
      ? "Journal"
      : path.startsWith("/contact")
        ? "Let's Talk"
        : path.startsWith("/about") || path.startsWith("/studio")
          ? "About"
          : "Home";
}
