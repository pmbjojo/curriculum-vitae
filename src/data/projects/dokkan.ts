import type { TProject } from "@/schemas/project";

export const dokkan: TProject = {
  title: "Dokkan Explorer",
  name: "Dokkan Explorer",
  summary: "Explorateur de cartes Dokkan Battle",
  description:
    "Un site web permettant de consulter et explorer la base de données des cartes du jeu mobile Dragon Ball Z: Dokkan Battle. Il propose une interface interactive avec filtres et recherches avancées.",
  technologies: ["Next.js", "Drizzle", "Shadcn", "TailwindCSS"],
  type: "Personnel",
  date: new Date("2025-01-01"),
  repository: "https://github.com/pmbjojo/dokkan",
  // website: "https://dokkan-explorer.vercel.app",
  show: ["web"],
};
