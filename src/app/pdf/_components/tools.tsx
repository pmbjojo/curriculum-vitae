"use client";

import { Download, Printer } from "lucide-react";

import { CtaButton, CtaLink } from "@/components/web/cta-link";
import { fileName } from "@/lib/utils";

/** The toolbar above the A4 sheet, left out when the page is printed. */
export function Tools() {
  return (
    <div className="flex justify-start gap-3 px-4 pt-6 md:justify-end md:px-0 print:hidden">
      <CtaButton variant="outline" onClick={() => window.print()}>
        <Printer className="size-4" />
        Imprimer
      </CtaButton>
      <CtaLink href={`/${fileName}`} download={fileName}>
        <Download className="size-4" />
        Télécharger
      </CtaLink>
    </div>
  );
}
