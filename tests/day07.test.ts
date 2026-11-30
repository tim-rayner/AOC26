import { describe, expect, it } from "vitest";
import { Day07 } from "../src/day07/day07.ts";

describe("Day 07", () => {
  const day = new Day07();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day07);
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
