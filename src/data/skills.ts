import type { TSkill, TSoftSkill } from "@/schemas/skill";

export const skills: TSkill[] = [
  {
    domain: "Langages",
    items: ["C#", "TypeScript", "Java", "Kotlin", "C++", "Python"],
    show: ["pdf"],
  },
  {
    domain: "Frameworks",
    items: [".NET", "Blazor", "React", "Node.js", "Next.js"],
    show: ["pdf"],
  },
  {
    domain: "Infrastructure",
    items: ["Docker", "GitLab CI", "Linux", "Azure", "Terraform", "Ansible"],
    show: ["pdf"],
  },
  {
    domain: "Base de données",
    items: ["PostgreSQL", "Oracle", "SQLite"],
    show: ["pdf"],
  },
  { domain: "Gestion de versions", items: ["Git", "SVN"], show: ["pdf"] },
];

export const softSkills: TSoftSkill[] = [
  {
    name: "Pédagogie",
    description:
      "J'aime transmettre mes connaissances et accompagner les autres dans leur apprentissage.",
    example:
      "Formation de 2 développeurs à React et à l'architecture de l'application (SDEL)",
    show: ["web", "pdf"],
  },
  {
    name: "Curiosité",
    description:
      "J'explore régulièrement de nouveaux domaines pour enrichir mes compétences.",
    example:
      "Expérimentation de plusieurs outils de génération d'OS avant de retenir Yocto Project (SDEL)",
    show: ["web", "pdf"],
  },
  {
    name: "Esprit critique",
    description:
      "J'analyse les situations avec recul afin de proposer des solutions pertinentes et d'améliorer continuellement mes méthodes de travail.",
    example:
      "Analyse de l'application existante avant sa refonte vers Blazor (Kropman)",
    show: ["web", "pdf"],
  },
  {
    name: "Initiative",
    description:
      "Je n'hésite pas à prendre des initiatives pour faire avancer les projets et proposer des améliorations, tout en restant à l'écoute de l'équipe.",
    example:
      "Contribution aux choix techniques et à l'industrialisation du projet (Qstomize)",
    show: ["web", "pdf"],
  },
];
