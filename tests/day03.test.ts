import { describe, expect, it } from "vitest";
import { Day03 } from "../src/day03/day03.ts";

describe("Day 03", () => {
  const day = new Day03();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day03);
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
