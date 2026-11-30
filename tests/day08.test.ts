import { describe, expect, it } from "vitest";
import { Day08 } from "../src/day08/day08.ts";

describe("Day 08", () => {
  const day = new Day08();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day08);
  });

  it("challenge1 exists and is not implemented", () => {
    expect(typeof day.challenge1).toBe("function");
    expect(() => day.challenge1()).toThrowError(/^not implemented$/);
  });

  it("challenge2 exists and is not implemented", () => {
    expect(typeof day.challenge2).toBe("function");
    expect(() => day.challenge2()).toThrowError(/^not implemented$/);
  });
});
