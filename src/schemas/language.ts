import { z } from "zod";

import { showOn } from "./surface";

export const SLanguage = z.object({
  name: z.string(),
  level: z.string(),
  show: showOn("pdf"),
});
export type TLanguage = z.infer<typeof SLanguage>;
