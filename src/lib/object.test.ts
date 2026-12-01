import { expect, test } from "bun:test";

import { keysOf } from "./object";

test("keysOf returns the own keys of an object literal", () => {
  expect(keysOf({ GitHub: 1, LinkedIn: 2 })).toEqual(["GitHub", "LinkedIn"]);
});
