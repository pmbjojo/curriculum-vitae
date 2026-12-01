import { motion } from "motion/react";
import Image from "next/image";

import { resume } from "@/data";
import Cutout from "@/public/profile-cutout.png";

/** The cut-out portrait in a hairline frame, over an offset orange block. */
export function HeroImage() {
  return (
    <motion.div
      className="flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="relative size-70 md:size-80 lg:size-100">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-4 translate-y-4 bg-primary"
        />
        <div className="absolute inset-0 overflow-hidden border bg-background">
          <Image
            src={Cutout}
            alt={`Portrait de ${resume.firstName} ${resume.lastName}`}
            priority
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 280px"
            className="size-full object-cover object-top"
          />
        </div>
      </div>
    </motion.div>
  );
}
