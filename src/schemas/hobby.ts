import { z } from "zod";

import { showOn } from "./surface";

export const SHobby = z.object({
  name: z.string(),
  show: showOn("pdf"),
});
export type THobby = z.infer<typeof SHobby>;
