import type { TProject } from "@/schemas/project";

export const flashmobiles: TProject = {
  title: "Flashmobiles",
  name: "Jeu avec voitures télécommandées",
  summary:
    "Voitures télécommandées contrôlées via une interface web en temps réel",
  description:
    "Un projet universitaire consistant à développer un jeu où des voitures télécommandées sont contrôlées via une interface web en temps réel. Le jeu met en scène trois véhicules, un 'Tank' et deux 'Flashmobiles'. Les 'Flashmobiles' doivent percuter le tank pour marquer des points.",
  technologies: ["Python", "Tornado", "Raspberry Pi", "JavaScript"],
  type: "Académique",
  date: new Date("2021-01-01"),
  show: ["web"],
};
