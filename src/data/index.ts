import { intervalToDuration } from "date-fns";

import { SResume, type TResume } from "@/schemas";

import { education } from "./education";
import { experience } from "./experience";
import { languages } from "./languages";
import { projects } from "./projects";
import { references } from "./references";
import { skills, softSkills } from "./skills";
import { socials } from "./socials";

const startDate = experience.toSorted(
  (a, b) => a.dates.start.getTime() - b.dates.start.getTime(),
)[0].dates.start;
const yearsOfExperience = intervalToDuration({
  start: startDate,
  end: new Date(),
}).years;

const data: TResume = {
  title: "Développeur Full Stack .NET",
  birthday: new Date("2001-04-20"),
  firstName: "Joshua",
  lastName: "Jourdam",
  email: "jourdamj@gmail.com",
  phone: "+33 6 67 18 13 24",
  socials,
  website: "https://joshua-jourdam.vercel.app/",
  highlights: {
    experience: `+${yearsOfExperience} ans d'expérience en développement logiciel`,
    education: "Diplôme d'Ingénieur en Informatique et Systèmes d'Information",
    localisation: "Disponible sur la région **Grand Ouest**",
  },
  address: {
    institution: "Home",
    street: "32 route tourtique",
    city: "Bretteville",
    state: "Manche",
    zip: "50110",
    country: "France",
  },
  drivingLicense: "B",
  keywords: [".NET / C#", "Blazor", "Docker", "TypeScript"],
  skills,
  softSkills,
  projects,
  experience,
  education,
  languages,
  summary: `Ingénieur logiciel avec **${yearsOfExperience} ans d'expérience**, je conçois des applications métiers en **C#** / **.NET** et **Blazor**. Chez **Qstomize** (groupe Renault), je suis référent technique de l'équipe de développement : je développe le système critique d'homologation des véhicules et j'ai engagé la conteneurisation des applications avec **Docker**. Auparavant, j'ai développé des outils embarqués en **C++** et **React** pour la supervision d'automates des postes électriques français.`,
  hobbies: [
    { name: "Curiosité technologique", show: ["pdf"] },
    { name: "Sports loisirs", show: ["pdf"] },
    { name: "Stratégie et réflexion", show: ["pdf"] },
    { name: "Mangas/Jeux vidéo", show: ["pdf"] },
  ],
  references,
};

const result = SResume.safeParse(data);
if (!result.success) {
  console.error(result.error);
}
export const resume = result.data ?? data;
