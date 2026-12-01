import { FiGithub, FiLinkedin } from "react-icons/fi";
import z from "zod";

import { keysOf } from "@/lib/object";

export const SocialIcon = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
};

export const SSocial = z.object({
  name: z.literal(keysOf(SocialIcon)),
  link: z.string(),
});
export type TSocial = z.infer<typeof SSocial>;
