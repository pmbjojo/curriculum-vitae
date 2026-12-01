import { z } from "zod";

import { SAddress, SDates } from "./utils";

export const STask = z.object({
  title: z.string(),
  goal: z.string(),
  technologies: z.array(z.string()),
  roles: z.array(z.string()),
  results: z.array(z.string()),
  skills: z.array(z.string()),
  description: z.string(),
});

export const SExperience = z.object({
  title: z.string(),
  department: z.string(),
  contract: z.literal([
    "Stage",
    "CDI",
    "Apprentissage",
    "Stage international",
    "Prestation",
  ]),
  address: SAddress,
  dates: SDates,
  description: z.string(),
  tasks: z.array(STask),
  technologies: z.array(z.string()),
  methodologies: z.array(z.string()),
  website: z.url(),
  icon: z.string(),
  // How the job appears on the one-page PDF; see src/lib/pdf.ts.
  showInPdf: z.boolean().optional(),
  pdfBullets: z.int().positive().optional(),
});
export type TExperience = z.infer<typeof SExperience>;
