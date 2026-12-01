/** `Object.keys` typed with the object's own keys, for literal lookup tables. */
export function keysOf<T extends object>(object: T): (keyof T)[] {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- only used on object literals, whose runtime keys are exactly keyof T
  return Object.keys(object) as (keyof T)[];
}
