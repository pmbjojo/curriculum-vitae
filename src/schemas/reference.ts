import { z } from "zod";

import { showOn } from "./surface";

export const SReference = z.object({
  name: z.string(),
  position: z.string(),
  company: z.string(),
  phone: z.string().optional(),
  email: z.email().optional(),
  show: showOn("pdf"),
});
export type TReference = z.infer<typeof SReference>;
