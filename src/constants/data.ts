import p2 from "../assets/bmi.webp";
import p6 from "../assets/gena.webp";
import p3 from "../assets/ideapulse.webp";
import p1 from "../assets/summarizer.webp";
import p5 from "../assets/tosrag.webp";
import p4 from "../assets/wander.webp";

import a1 from "../assets/aircanvas.webp";
import h1 from "../assets/valentine.webp";
import pa from "../assets/palette.webp";

import c1 from "../assets/achievements/LUD.webp";
import c2 from "../assets/achievements/cfc.webp";
import c4 from "../assets/achievements/hoc.webp";
import ideathon from "../assets/achievements/ideathon.webp";
import mentor from "../assets/achievements/mentor.webp";
import sisu from "../assets/achievements/sisu.webp";

export interface NavigationItem {
  title: string;
  target: string;
  // The flag's colour, matching the section it opens.
  surface: string;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  place: string;
  points: string[];
  // Named pieces of work, for a job with several.
  highlights?: { title: string; detail: string }[];
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  technologies: string;
  githubLink: string;
  date: string;
  image: string;
  // Which part of the screenshot to keep when it is cropped; the top by default.
  crop?: string;
  // A working version shown in place of the screenshot.
  demo?: "palette";
}

export interface SkillGroup {
  label: string;
  items: string[];
  // Projects where the group was put to work, shown as evidence beside it.
  usedIn: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

export interface ResearchProject {
  title: string;
  question: string;
  method: string;
  githubLink: string;
}

export const navigation: NavigationItem[] = [
  { title: "About", target: "about", surface: "paper" },
  { title: "Work", target: "work", surface: "gold" },
  { title: "Research", target: "research", surface: "blue" },
  { title: "Experience", target: "experience", surface: "paper" },
  { title: "Skills", target: "skills", surface: "green" },
  { title: "Playground", target: "playground", surface: "red" },
  { title: "Achievements", target: "achievements", surface: "paper" },
  { title: "Contact", target: "contact", surface: "ink" },
];

export const jobs: Job[] = [
  {
    company: "SyncGTM",
    role: "Founding Software Engineer",
    period: "Feb 2025 \u2013 Present",
    place: "Sydney, Australia (remote)",
    points: [
      "First engineer at an early-stage startup, where I helped grow the engineering team to four. I work across the whole product, on a Next.js and NestJS platform.",
    ],
    highlights: [
      {
        title: "End-to-end features",
        detail:
          "I take features from the data model and API through to the interface, working directly with designers and backend engineers.",
      },
      {
        title: "Table features",
        detail:
          "Table views for large datasets, built with TanStack Table, on a data layer where edits show up right away.",
      },
      {
        title: "Data enrichment tools",
        detail:
          "Several of the platform\u2019s enrichment tools, connected to outside APIs. Rate limits and retries are handled, so jobs don\u2019t drop data when a provider fails.",
      },
      {
        title: "MCP features",
        detail:
          "Including a server that lets other AI tools use what the platform can do.",
      },
    ],
  },
  {
    company: "Codse Tech",
    role: "Junior Developer",
    period: "Jan 2024 \u2013 Sep 2024",
    place: "Pokhara, Nepal",
    points: [
      "Built React and TypeScript interfaces on top of REST APIs, and contributed features and fixes to Animata, an open-source project.",
    ],
  },
];

export const research: ResearchProject = {
  title: "Does pipeline design matter for legal question answering?",
  question:
    "When a RAG system answers questions about Terms of Service, what changes the answer more: how the document is chunked, or which model writes the reply?",
  method:
    "With Sudha Paudel, I tested 15 ways of splitting the GitHub and Netflix terms, then compared a local Llama 3.1 8B with Claude Opus, using 30 hand-written questions scored by an LLM judge.",
  githubLink: "https://github.com/llaxmi/tos-rag",
};

export const projects: Project[] = [
  {
    title: "ToS RAG",
    tagline: "Ask the fine print, get the exact clause.",
    description:
      "ToS RAG answers questions about the GitHub and Netflix terms, citing the clause behind each claim. It is the demo of my final-year research, built with Sudha Paudel.",
    technologies: "TypeScript, Hono, PostgreSQL, pgvector, Ollama, Claude API, Python",
    githubLink: "https://github.com/llaxmi/tos-rag",
    date: "Aug 2026",
    image: p5,
  },
  {
    title: "GENA",
    tagline: "Turns your study notes into quizzes.",
    description:
      "GENA is an AI-powered web app that helps students learn by automatically generating personalized quizzes from study material.",
    technologies: "Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Ollama, Docker",
    githubLink: "https://github.com/llaxmi/GENA",
    date: "Nov 2025",
    image: p6,
    crop: "object-left",
  },
  {
    title: "Summarizer",
    tagline: "Long documents in, short summaries out.",
    description:
      "A web app that turns long files into concise summaries, using OpenAI's models and LangChain.",
    technologies: "Next.js, OpenAI, LangChain, Tailwind CSS",
    githubLink: "https://github.com/llaxmi/summarizer",
    date: "Jan 2025",
    image: p1,
  },
  {
    title: "BMI",
    tagline: "Body mass index, one screen, no clutter.",
    description:
      "BMI is a simple mobile app that helps users calculate their BMI based on their height and weight, with a clear and concise display of the result.",
    technologies: "React Native, JavaScript, Tailwind CSS",
    githubLink: "https://github.com/llaxmi/bmi-native.git",
    date: "Dec 2024",
    image: p2,
  },
  {
    title: "IdeaPulse",
    tagline: "Has YC already funded your idea?",
    description:
      "IdeaPulse is a tool that helps users quickly explore if similar startup ideas have been funded by Y Combinator. It searches through a large collection of YC-funded projects.",
    technologies: "React, Vite, LangChain, Ollama, Vector Store",
    githubLink: "https://github.com/llaxmi/IdeaPulse.git",
    date: "Oct 2024",
    image: p3,
  },
  {
    title: "Wander Pokhara",
    tagline: "Hidden places in my hometown.",
    description:
      "Wander Pokhara is a web app for travel enthusiasts to discover and share hidden gems in Pokhara, Nepal, and learn about their history and culture.",
    technologies: "Express, Node.js, Tailwind CSS, HTML",
    githubLink: "https://github.com/llaxmi/wander-pokhara.git",
    date: "Aug 2024",
    image: p4,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Interfaces",
    items: ["TypeScript", "React", "Next.js", "React Native", "Tailwind CSS", "TanStack Query"],
    usedIn: ["GENA", "Summarizer", "BMI"],
  },
  {
    label: "Servers",
    items: ["Node.js", "NestJS", "Express", "Hono", "Python"],
    usedIn: ["ToS RAG", "Wander Pokhara", "SyncGTM"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "pgvector", "Prisma", "MongoDB"],
    usedIn: ["ToS RAG", "GENA"],
  },
  {
    label: "Language models",
    items: ["Claude API", "OpenAI", "LangChain", "Ollama", "RAG"],
    usedIn: ["ToS RAG", "IdeaPulse", "Summarizer"],
  },
  {
    label: "Tooling",
    items: ["Git", "Docker", "Vite", "Storybook"],
    usedIn: ["GENA", "IdeaPulse"],
  },
  {
    label: "Foundations",
    items: ["JavaScript", "C", "C++"],
    usedIn: ["Coursework at GCES"],
  },
];

export const funProjects: Project[] = [
  {
    title: "Colour Palette Generator",
    tagline: "Any image in, a usable palette out.",
    description:
      "An editorial colour laboratory — drop any image and extract a five-part Pantone-style palette, adjust tones, and export ready-to-use CSS or Tailwind config.",
    technologies: "React, Tailwind CSS",
    githubLink: "https://github.com/llaxmi/palette-picker",
    date: "Mar 2026",
    image: pa,
    demo: "palette",
  },
  {
    title: "Air Canvas",
    tagline: "Draw in the air with your hands.",
    description:
      "Air Canvas is a web app that lets you draw in the air using your webcam and hand tracking.",
    technologies: "React 19, TypeScript, MediaPipe Hands, React Three Fiber, Three.js, Tailwind CSS",
    githubLink: "https://github.com/llaxmi/air-canvas.git",
    date: "Jan 2026",
    image: a1,
  },
  {
    title: "Valentine's Card",
    tagline: "A card you can actually send.",
    description:
      "A small web app for sending a Valentine's Day card to someone, with shareable links and multiple languages.",
    technologies: "React 18, Tailwind CSS, Framer Motion, Supabase, Zustand, i18next",
    githubLink: "https://github.com/llaxmi/valentine",
    date: "Feb 2026",
    image: h1,
  },
];

export const achievements: Achievement[] = [
  {
    title: "Hour of Code",
    issuer: "Code.org",
    date: "Jan 2025",
    image: c4,
    description:
      "Taught programming basics and internet safety to students as part of the global Hour of Code initiative.",
  },
  {
    title: "Codefest Hackathon 2024",
    issuer: "Code For Change",
    date: "Dec 2024",
    image: c2,
    description:
      "Built solutions to real-world problems under time pressure, working collaboratively across a full hackathon weekend.",
  },
  {
    title: "Git & GitHub Mentor",
    issuer: "GCES Girls Tech",
    date: "Dec 2024",
    image: mentor,
    description:
      "Mentored students through version control — collaborative workflows, branching strategies, and open-source contribution.",
  },
  {
    title: "Provincial Ideathon — First Prize",
    issuer: "Code For Change",
    date: "Nov 2024",
    image: ideathon,
    description:
      "Won first prize for a prototype that detects plant disease from leaf images.",
  },
  {
    title: "30 Days Learning Challenge",
    issuer: "Kathmandu Engineering College",
    date: "Sep–Oct 2024",
    image: c1,
    description:
      "Completed a 30-day intensive challenge in artificial intelligence, with consistent daily progress.",
  },
  {
    title: "Project Exhibition",
    issuer: "10th GCES IT Expo",
    date: "Jun 2023",
    image: sisu,
    description:
      "Exhibited a working project to the academic community, presenting practical applications of programming knowledge.",
  },
];
