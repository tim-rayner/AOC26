import { describe, expect, it } from "vitest";
import { Day11 } from "../src/day11/day11.ts";

describe("Day 11", () => {
  const day = new Day11();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day11);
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
