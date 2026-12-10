import { TechIconId } from "@/components/ui/TechIcons";
import { Language } from "./translations";

export interface CoreSkill {
  id: TechIconId;
  name: string;
  kind: Record<Language, string>;
  bgColor: string;
  textColor: string;
}

const LANG: Record<Language, string> = {
  pt: "Linguagem",
  en: "Language",
  es: "Lenguaje",
};

const FRAMEWORK: Record<Language, string> = {
  pt: "Framework",
  en: "Framework",
  es: "Framework",
};

const LIBRARY: Record<Language, string> = {
  pt: "Biblioteca",
  en: "Library",
  es: "Biblioteca",
};

const TOOL: Record<Language, string> = {
  pt: "Ferramenta",
  en: "Tool",
  es: "Herramienta",
};

/**
 * Core languages, frameworks, libraries, and tools displayed together in one clean grid.
 */
export const coreSkills: CoreSkill[] = [
  { id: "python", name: "Python", kind: LANG, bgColor: "#C8E64A", textColor: "#230D1A" },
  { id: "javascript", name: "JavaScript", kind: LANG, bgColor: "#FFAE42", textColor: "#230D1A" },
  { id: "typescript", name: "TypeScript", kind: LANG, bgColor: "#9D85FF", textColor: "#14081A" },
  { id: "java", name: "Java", kind: LANG, bgColor: "#FDA4AF", textColor: "#4B1535" },
  { id: "c", name: "C", kind: LANG, bgColor: "#7DD3FC", textColor: "#14081A" },
  { id: "sql", name: "SQL", kind: LANG, bgColor: "#A7F3D0", textColor: "#14221B" },
  {
    id: "html",
    name: "HTML",
    kind: { pt: "Marcação", en: "Markup", es: "Marcado" },
    bgColor: "#FFAE42",
    textColor: "#230D1A",
  },
  {
    id: "css",
    name: "CSS",
    kind: { pt: "Estilização", en: "Styling", es: "Estilos" },
    bgColor: "#7DD3FC",
    textColor: "#14081A",
  },
  { id: "tailwind", name: "Tailwind CSS", kind: FRAMEWORK, bgColor: "#A7F3D0", textColor: "#14221B" },
  { id: "react", name: "React", kind: LIBRARY, bgColor: "#F3C8DC", textColor: "#4B1535" },
  { id: "nextjs", name: "Next.js", kind: FRAMEWORK, bgColor: "#4B1535", textColor: "#FAF2F6" },
  { id: "fastapi", name: "FastAPI", kind: FRAMEWORK, bgColor: "#C8E64A", textColor: "#230D1A" },
  { id: "electron", name: "Electron", kind: FRAMEWORK, bgColor: "#9D85FF", textColor: "#14081A" },
  { id: "pandas", name: "Pandas", kind: LIBRARY, bgColor: "#F3C8DC", textColor: "#4B1535" },
  { id: "scikitlearn", name: "Scikit-Learn", kind: LIBRARY, bgColor: "#FFAE42", textColor: "#230D1A" },
  { id: "opencv", name: "OpenCV", kind: LIBRARY, bgColor: "#C8E64A", textColor: "#230D1A" },
  { id: "git", name: "Git & GitHub", kind: TOOL, bgColor: "#4B1535", textColor: "#FAF2F6" },
];
