import type { Metadata } from "next";

import { resume } from "@/data";

import { CurriculumVitae } from "./_components/curriculum-vitae";
import { Tools } from "./_components/tools";

export const metadata: Metadata = {
  title: `${resume.firstName} ${resume.lastName} - PDF`,
};

export default function PdfPage() {
  return (
    <div className="flex bg-accent">
      {/* As wide as the A4 sheet, so the toolbar lines up with its edge. */}
      <div className="mx-auto flex w-fit flex-col print:mx-0 print:w-full">
        <Tools />
        <CurriculumVitae />
      </div>
    </div>
  );
}
