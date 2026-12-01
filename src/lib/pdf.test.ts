import { describe, expect, test } from "bun:test";

import type { TExperience } from "@/schemas/experience";

import { pdfJobs, pickPdfBullets } from "./pdf";

const task = (...skills: string[]) => ({ skills });

describe("pdfJobs", () => {
  test("leaves out the jobs hidden from the PDF, keeping the order", () => {
    type Job = Pick<TExperience, "website" | "showInPdf">;
    const current: Job = { website: "https://current.example" };
    const hidden: Job = { website: "https://hidden.example", showInPdf: false };
    const older: Job = { website: "https://older.example", showInPdf: true };

    expect(pdfJobs([current, hidden, older])).toEqual([current, older]);
  });
});

describe("pickPdfBullets", () => {
  test("alternates between a job's tasks so each one is represented", () => {
    expect(
      pickPdfBullets({
        tasks: [task("a1", "a2", "a3"), task("b1", "b2")],
        pdfBullets: 5,
      }),
    ).toEqual(["a1", "b1", "a2", "b2", "a3"]);
  });

  test("shows 3 bullets when the job sets no count", () => {
    expect(pickPdfBullets({ tasks: [task("a1", "a2", "a3", "a4")] })).toEqual([
      "a1",
      "a2",
      "a3",
    ]);
  });
});
