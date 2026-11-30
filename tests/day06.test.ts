import { describe, expect, it } from "vitest";
import { Day06 } from "../src/day06/day06.ts";

describe("Day 06", () => {
  const day = new Day06();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day06);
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
