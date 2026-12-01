import { motion } from "motion/react";

import { SocialLink } from "@/components/web/social-link";
import { resume } from "@/data";

export function HeroSocials() {
  return (
    <motion.div
      className="mt-4 flex items-center gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {resume.socials.map((s) => (
        <SocialLink key={s.name} name={s.name} link={s.link} />
      ))}
    </motion.div>
  );
}
