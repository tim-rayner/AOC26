import { describe, expect, it } from "vitest";
import { Day09 } from "../src/day09/day09.ts";

describe("Day 09", () => {
  const day = new Day09();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day09);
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
