import { describe, expect, it } from "vitest";
import { Day10 } from "../src/day10/day10.ts";

describe("Day 10", () => {
  const day = new Day10();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day10);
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
