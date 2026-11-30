import { describe, expect, it } from "vitest";
import { Day05 } from "../src/day05/day05.ts";

describe("Day 05", () => {
  const day = new Day05();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day05);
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
