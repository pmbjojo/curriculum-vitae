import type { TReference } from "@/schemas/reference";

export const references: TReference[] = [
  {
    name: "Xavier Mannechet",
    position: "Responsable domaine SI",
    company: "Qstomize",
    email: "xavier.mannechet@renault.com",
    show: ["pdf"],
  },
  {
    name: "Sébastien Barré",
    position: "Chef d'équipe logiciel",
    company: "SDEL Contrôle Commande",
    email: "sebastien.barre@vinci-energies.net",
    show: ["pdf"],
  },
  // Kropman internship; the PDF keeps the two most recent references.
  {
    name: "Gert-Jan van Rossum",
    position: "Responsable équipe innovation",
    company: "Kropman",
    email: "gert-jan.van.rossum@kropman.nl",
    show: [],
  },
];
