import { describe, expect, it } from "vitest";
import { Day01 } from "../src/day01/day01.ts";

describe("Day 01", () => {
  const day = new Day01();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day01);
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
