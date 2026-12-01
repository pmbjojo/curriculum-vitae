import { describe, expect, test } from "bun:test";

import { SResume } from "@/schemas";

import { resume } from ".";

const newestFirst = (dates: number[]) =>
  dates.every((date, i) => i === 0 || dates[i - 1] >= date);

const endOrNow = (dates: { end?: Date }) =>
  dates.end?.getTime() ?? Number.POSITIVE_INFINITY;

const unique = (values: string[]) => new Set(values).size === values.length;

describe("resume data", () => {
  test("matches the resume schema", () => {
    const result = SResume.safeParse(resume);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  test("lists experience from the current or latest job back", () => {
    expect(
      newestFirst(resume.experience.map((e) => endOrNow(e.dates))),
    ).toBeTrue();
  });

  test("lists education from the latest diploma back", () => {
    expect(
      newestFirst(resume.education.map((e) => endOrNow(e.dates))),
    ).toBeTrue();
  });

  test("lists projects from the newest back", () => {
    expect(
      newestFirst(resume.projects.map((p) => p.date.getTime())),
    ).toBeTrue();
  });

  test("starts every interval before it ends", () => {
    for (const { dates } of [...resume.experience, ...resume.education]) {
      if (dates.end)
        expect(dates.start.getTime()).toBeLessThan(dates.end.getTime());
    }
  });

  test("uses unique values where the UI keys lists by them", () => {
    expect(unique(resume.experience.map((e) => e.website))).toBeTrue();
    expect(
      unique(resume.experience.map((e) => e.address.institution)),
    ).toBeTrue();
    expect(unique(resume.education.map((e) => e.degree))).toBeTrue();
    expect(
      unique(resume.education.map((e) => e.address.institution)),
    ).toBeTrue();
    expect(unique(resume.projects.map((p) => p.title))).toBeTrue();
    expect(unique(resume.skills.map((s) => s.domain))).toBeTrue();
    expect(unique(resume.softSkills.map((s) => s.name))).toBeTrue();
    expect(unique(resume.socials.map((s) => s.name))).toBeTrue();
    for (const e of resume.experience) {
      expect(unique(e.tasks.map((t) => t.title))).toBeTrue();
    }
  });

  test("states the years of experience in the highlights", () => {
    expect(resume.highlights.experience).toMatch(/^\+\d+ ans d'expérience/);
  });
});
