import { describe, expect, it } from "vitest";
import { Day02 } from "../src/day02/day02.ts";

describe("Day 02", () => {
  const day = new Day02();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day02);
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
