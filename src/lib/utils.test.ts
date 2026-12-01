import { afterEach, describe, expect, setSystemTime, test } from "bun:test";

import { keysOf } from "./object";
import { displayDuration, displayInterval, fileName, mapLink } from "./utils";

afterEach(() => {
  setSystemTime();
});

describe("displayInterval", () => {
  test("formats a closed interval in French", () => {
    expect(
      displayInterval({
        start: new Date(2023, 0, 15),
        end: new Date(2024, 5, 30),
      }),
    ).toBe("janv. 2023 - juin 2024");
  });

  test("shows an open interval as ongoing", () => {
    expect(displayInterval({ start: new Date(2025, 10, 1) })).toBe(
      "nov. 2025 - Aujourd'hui",
    );
  });

  test("accepts a custom date format", () => {
    expect(
      displayInterval(
        { start: new Date(2019, 8, 1), end: new Date(2022, 7, 31) },
        "yyyy",
      ),
    ).toBe("2019 - 2022");
  });
});

describe("displayDuration", () => {
  test("formats the length of a closed interval", () => {
    expect(
      displayDuration({
        start: new Date(2023, 0, 1),
        end: new Date(2024, 6, 1),
      }),
    ).toBe("1 an 6 mois");
  });

  test("measures an open interval up to today", () => {
    setSystemTime(new Date(2026, 2, 1));
    expect(displayDuration({ start: new Date(2025, 11, 1) })).toBe("3 mois");
  });
});

test("fileName names the PDF after the resume owner", () => {
  expect(fileName).toBe("CV Joshua JOURDAM.pdf");
});

test("mapLink builds a Google Maps search for an address", () => {
  expect(
    mapLink({
      institution: "ESEO",
      street: "10 boulevard Jean Jeanneteau",
      city: "Angers",
      state: "Maine-et-Loire",
      zip: "49100",
      country: "France",
    }),
  ).toBe(
    "https://www.google.com/maps/search/?api=1&query=10 boulevard Jean Jeanneteau+Angers+Maine-et-Loire+49100+France",
  );
});

test("keysOf returns the own keys of an object literal", () => {
  expect(keysOf({ GitHub: 1, LinkedIn: 2 })).toEqual(["GitHub", "LinkedIn"]);
});
