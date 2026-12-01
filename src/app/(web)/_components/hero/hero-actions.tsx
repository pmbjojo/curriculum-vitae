import { ArrowRight, Download, FileText, Mail } from "lucide-react";
import { motion } from "motion/react";

import { CtaLink } from "@/components/web/cta-link";
import { resume } from "@/data";
import { fileName } from "@/lib/utils";

/** One primary action, and the CV as an outline pair: open or download. */
export function HeroActions() {
  const cv = `/${fileName}`;
  return (
    <motion.div
      className="flex flex-col gap-3 sm:flex-row"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <CtaLink href={`mailto:${resume.email}`}>
        <Mail className="size-4" />
        Me contacter
        <ArrowRight className="size-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
      </CtaLink>
      <div className="flex">
        <CtaLink
          variant="outline"
          href={cv}
          target="_blank"
          rel="noopener noreferrer"
          className="grow border-r-0"
        >
          <FileText className="size-4" />
          CV (PDF)
        </CtaLink>
        <CtaLink
          variant="outline"
          size="icon"
          href={cv}
          download={fileName}
          aria-label="Télécharger le CV"
        >
          <Download className="size-4" />
        </CtaLink>
      </div>
    </motion.div>
  );
}
