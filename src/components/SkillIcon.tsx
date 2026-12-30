import { FileSearch, LucideIcon, Sparkles, Waypoints } from "lucide-react";
import {
  siC, siClaude, siCplusplus, siDocker, siExpress, siGit, siHono, siJavascript, siLangchain, siMongodb,
  siNestjs, siNextdotjs, siNodedotjs, siOllama, siPostgresql, siPrisma, siPython, siReact, siReactquery,
  siStorybook, siTailwindcss, siTypescript, siVite,
} from "simple-icons";

const LOGOS: Record<string, { path: string }> = {
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "React Native": siReact,
  "Tailwind CSS": siTailwindcss,
  "TanStack Query": siReactquery,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  Express: siExpress,
  Hono: siHono,
  Python: siPython,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  MongoDB: siMongodb,
  "Claude API": siClaude,
  LangChain: siLangchain,
  Ollama: siOllama,
  Git: siGit,
  Docker: siDocker,
  Vite: siVite,
  Storybook: siStorybook,
  JavaScript: siJavascript,
  C: siC,
  "C++": siCplusplus,
};

// Plain symbols for the skills that have no logo in the set.
const SYMBOLS: Record<string, LucideIcon> = {
  OpenAI: Sparkles,
  pgvector: Waypoints,
  RAG: FileSearch,
};

const SkillIcon = ({ name }: { name: string }) => {
  const logo = LOGOS[name];
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-current" aria-hidden>
        <path d={logo.path} />
      </svg>
    );
  }
  const Symbol = SYMBOLS[name];
  return Symbol ? <Symbol size={20} className="shrink-0" aria-hidden /> : null;
};

export default SkillIcon;
