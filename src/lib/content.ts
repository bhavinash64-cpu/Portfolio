import monolith from "@/assets/hero-monolith.jpg";
import hostelxThumb from "@/assets/thumbnails/hostelx.webp";
import careerpilotxThumb from "@/assets/thumbnails/careerpilotx.webp";
import nimbusThumb from "@/assets/thumbnails/nimbus-os.webp";
import cubexThumb from "@/assets/thumbnails/cubex.webp";
import invitelyxThumb from "@/assets/thumbnails/invitelyx.webp";
import mascotBoardImg from "@/assets/thumbnails/mascot-board.webp";
export const images = { monolith };
export const mascotBoard = {
  url: mascotBoardImg,
  alt: "Refined Blue Robot Design Board showing structure, expressions, color variations and design DNA for Bhavinash's B mascot",
};
export const linkedin = "https://www.linkedin.com/in/bhavinash-vemuluri-a37536287";
export const github = 'https://github.com/bhavinash64-cpu';
export type Project = { slug: string; title: string; discipline: "Software" | "Games" | "Figma"; summary: string; mark: string; visual: string; body: string[]; repository?: string; website?: string; thumbnail?: { url: string; alt: string }; screenshot?: {url:string;alt:string} };
export const projects: Project[] = [
  { slug: "hostelx", title: "HostelX", discipline: "Software", mark: "HX", visual: "hostel", summary: "A student hostel and accommodation management platform.", thumbnail: { url: hostelxThumb, alt: "HostelX — The Complete Hostel Management System thumbnail" }, body: [] },
  { slug: "careerpilotx", title: "CareerPilotX", discipline: "Software", mark: "CP", visual: "career", summary: "An AI-powered career assistant and resume platform.", repository: 'https://github.com/bhavinash64-cpu/CareerPilotX', website: 'https://career-pilot-x.vercel.app', thumbnail: { url: careerpilotxThumb, alt: "CareerPilotX — Your AI Career Assistant thumbnail" }, body: ['The public repository contains a JavaScript, HTML and CSS career platform. Its documentation describes tools for resume building, skill-gap analysis, cover letters and career guidance.', 'The linked public website presents a placement-preparation experience, with learning, interview practice, resume analysis and a 3D tour.'] },
  { slug: "nimbus-os", title: "Nimbus OS / Cloud OS", discipline: "Software", mark: "N", visual: "nimbus", summary: "An AI-native cloud operating system and workspace concept.", thumbnail: { url: nimbusThumb, alt: "Nimbus OS — Your AI-Native Cloud OS thumbnail" }, body: [] },
  { slug: "cubex", title: "CubeX", discipline: "Games", mark: "CX", visual: "cube", summary: "A cube puzzle and algorithm-based game project.", thumbnail: { url: cubexThumb, alt: "CubeX — The Ultimate Cube Learning Platform thumbnail" }, body: [] },
  { slug: "3d-game-development", title: "3D Game Development", discipline: "Games", mark: "3D", visual: "dimension", summary: "Experiments and projects involving 3D game development.", body: [] },
  { slug: "horror-game", title: "Horror Game", discipline: "Games", mark: "HG", visual: "horror", summary: "A horror-themed game development project.", body: [] },
  { slug: "other-game-projects", title: "Other Game Projects", discipline: "Games", mark: "GP", visual: "games", summary: "Other personal game-development work.", body: [] },
  { slug: "pcis", title: "Police Communication Inventory System", discipline: "Software", mark: "PCIS", visual: "pcis", summary: "A police communication and inventory management project.", body: [] },
  { slug: "invitelyx", title: "Invitelyx", discipline: "Software", mark: "IX", visual: "invite", summary: "A digital wedding invitation project.", thumbnail: { url: invitelyxThumb, alt: "InvitelyX — Create Beautiful Digital Invitations thumbnail" }, body: [] },
  { slug: "stranger-things", title: "Stranger Things", discipline: "Figma", mark: "ST", visual: "stranger", summary: "A personal Figma UI/UX design exploration, not an official franchise product.", body: [] },
  { slug: "transformers", title: "Transformers", discipline: "Figma", mark: "TF", visual: "transformers", summary: "A personal Figma UI/UX design exploration, not an official franchise product.", body: [] },
  { slug: "harry-potter", title: "Harry Potter", discipline: "Figma", mark: "HP", visual: "potter", summary: "A personal Figma UI/UX design exploration, not an official franchise product.", body: [] },
];
export type Article = { slug: string; title: string; dek: string; section: string; body: { type: "p" | "h" | "quote"; text: string }[] };
export const articles: Article[] = [
 { slug: "developer-designer-builder", title: "Developer. Designer. Builder.", dek: "A personal profile at the intersection of technology, design and creative exploration.", section: "Profile", body: [{type:"p",text:"Bhavinash is a Grade 11 student based in Hyderabad, Telangana, India, actively exploring software development, UI/UX design and digital product development."},{type:"h",text:"A direction, not a finish line"},{type:"p",text:"His long-term ambition is to become an AI Engineer and build meaningful technology products."}] },
 { slug: "learning-through-exploration", title: "Learning through exploration", dek: "Courses, AI learning and participation in the lablab.ai hackathon community.", section: "Learning", body: [{type:"p",text:"Bhavinash’s learning includes Claude 101, a KIT Skill Hub course in Hyderabad and Canva AI Essentials."},{type:"h",text:"Building alongside others"},{type:"p",text:"He has participated in 3–4 hackathons through lablab.ai. This portfolio records participation, without claiming awards or outcomes."}] },
 { slug: "beyond-the-interface", title: "Beyond the interface", dek: "3D games, visual design, football, piano and art.", section: "Interests", body: [{type:"p",text:"Alongside artificial intelligence and software development, Bhavinash explores 3D and game development, creative technology, visual design and editing."},{type:"p",text:"His interests also include football, piano and art."}] },
];
export function portfolioMeta(title: string, description: string) { return [{ title: `${title} — BHAVINASH®` }, { name: "description", content: description }, { property: "og:title", content: `${title} — BHAVINASH®` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }]; }
export function activeSection(path: string) { return path.startsWith('/work') ? 'Work' : path.startsWith('/journal') ? 'Journal' : path.startsWith('/about') || path.startsWith('/studio') ? 'About' : 'Home'; }
