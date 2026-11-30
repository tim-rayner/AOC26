import { describe, expect, it } from "vitest";
import { Day12 } from "../src/day12/day12.ts";

describe("Day 12", () => {
  const day = new Day12();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day12);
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
