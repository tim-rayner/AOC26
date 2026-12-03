import { describe, expect, it } from "vitest";
import { Day02 } from "../src/day02/day02.ts";

describe("Day 02", () => {
  const day = new Day02();

  it("loads", () => {
    expect(day).toBeInstanceOf(Day02);
  });

 it("stepsToNext calculates steps between 2 different waypoints", () => {
    expect(day.stepsToNext("r", "v")).toEqual(5)
 })

 it("stepsToNext calculates steps through 1 entire waypoint cycle", () => {
    expect(day.stepsToNext("r", "r")).toEqual(day.waypoints.size)
 })


 it("C2 sorts by waypoint desc", () => {
   expect(day.sortWaypoints(["v", "r", "v", "b", "v", "g"])).toEqual([
     "r",
     "v",
     "v",
     "v",
     "b",
     "g",
   ]);
 });

});
