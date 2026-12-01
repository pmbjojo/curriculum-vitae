import { describe, expect, test } from "bun:test";

import type { TBullet, TTask } from "@/schemas/experience";

import { pdfBullets } from "./pdf";

type Task = Pick<TTask, "show" | "skills">;
const bullet = (text: string, show: TBullet["show"]) => ({ text, show });

describe("pdfBullets", () => {
  test("lists the selected bullets grouped by task, in data order", () => {
    const first: Task = {
      show: ["web", "pdf"],
      skills: [bullet("a1", ["pdf"]), bullet("a2", []), bullet("a3", ["pdf"])],
    };
    const second: Task = {
      show: ["web", "pdf"],
      skills: [bullet("b1", ["pdf"])],
    };

    expect(pdfBullets({ tasks: [first, second] })).toEqual(["a1", "a3", "b1"]);
  });

  test("leaves out the bullets of a task kept off the PDF", () => {
    const webOnly: Task = { show: ["web"], skills: [bullet("a1", [])] };

    expect(pdfBullets({ tasks: [webOnly] })).toEqual([]);
  });
});
