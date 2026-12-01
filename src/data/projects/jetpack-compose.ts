import type { TProject } from "@/schemas/project";

export const jetpackCompose: TProject = {
  title: "Jetpack Compose for Android Developers",
  name: "Formation Android / Jetpack Compose",
  summary:
    "Formation sur la création d'applications Android natives avec Jetpack Compose",
  description:
    "J'ai suivi un cours en ligne proposé par JetBrains Academy sur la plateforme Hyperskill, qui m'a permis de découvrir et d'apprendre à utiliser Jetpack Compose pour le développement d'interfaces utilisateur sur Android. Jetpack Compose est un framework moderne qui remplace le modèle impératif basé sur le XML par une approche déclarative en Kotlin, simplifiant ainsi la création et la gestion d'interfaces Android.",
  technologies: ["Kotlin", "Jetpack Compose", "Android"],
  type: "Personnel",
  date: new Date("2025-01-01"),
  // repository: "",
  website: "https://hyperskill.org/courses/66",
  show: ["web"],
};
