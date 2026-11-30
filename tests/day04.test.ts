import { describe, expect, it } from "vitest";
import { Day04 } from "../src/day04/day04.ts";

describe("Day 04", () => {
  const day = new Day04();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day04);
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
