import { Day } from "../day.ts";

/**
 * Ok lets just settle this... I overcomplicate things massively, and I also 
 * try to seperate concerns often. this comes from a product mindset which ik is useless 
 * in algos and data structures, I just find it hard to switch between the two modes especially 
 * when solving a problem like this.
 */

export class Day02 extends Day {
  readonly waypoints = new Map<string, number>([
    ["r", 1],
    ["o", 2],
    ["y", 3],
    ["g", 4],
    ["b", 5],
    ["v", 6],
  ]);

  constructor() {
    super("02");
  }

  /**
   * (r)ed - 1 (always start here)
   * (o)range - 2
   * (y)ellow - 3
   * (g)reen - 4
   * (b)lue - 5
   * (v)iolet - 6
   */

  // Step 1: starting from red, how many steps to get to the first waypoint?
  // Step 2: for the rest of the waypoints, how many steps to get to next waypoint.
  //
  // This could be solved in a recursive function or while loop - its one instruction repeated from red,
  // to the end of the list of instructions.

  // one gotcha is the beginning, we have to start on red, but if step 1 is red, then we don't need to count to it.

  public stepsToNext(pointA: string, pointB: string): number {
    const origin = this.waypoints.get(pointA)!;
    const dest = this.waypoints.get(pointB)!;

    if (origin == dest) return this.waypoints.size;

    return dest - origin;
  }

  async challenge1(): Promise<string> {
    let input = ["r"].concat((await this.loadInput()).split(""));

    let total = 0;

    for (let i = 0; i < input.length; i++) {
      // run steps for next unless there is no next.
      if (i == input.length - 1) {
        break;
      }

      //
      let nextStep = this.stepsToNext(input[i]!, input[i + 1]!);

      // is it negative?
      if (nextStep < 0) {
        // it is, so this means we need to find:
        // how far from the end is origin
        // how far from start is destination
        // add those numbers together

        // how far from end is our origin?

        let origin = Array.from(this.waypoints.keys()).indexOf(input[i]!);
        let fromEnd = this.waypoints.size - 1 - origin;

        let destination =
          Array.from(this.waypoints.keys()).indexOf(input[i + 1]!) + 1;
        let fromStart = destination;

        total = total + (fromEnd + fromStart);
      } else {
        total = total + nextStep;
      }
    }

    return total.toString();
  }

  /**
   * Rules:
   * 1. group identical colours together
   * 2. r is the first colour you can run for max effort
   * 3. after that, stepping back from the waypoints ceiling is the longest
   * way to go:
   *  - is there a bunch of V? if yes, it goes next
   *  - is there a bunch of b? if yes, it goes next
   *  - is there a bunch of g? if yes, it goes next
   */

  public mapToDigit(inputArr: string[]): number[] {
    var newArr: number[] = [];
    for (let i = 0; i < inputArr.length; i++) {
      newArr.push(this.waypoints.get(inputArr[i]!)!); //ik, ik, pocock would not be proud
    }
    return newArr;
  }

  public getByValue(map: Map<string, number>, searchValue: number) {
    for (let [key, value] of map.entries()) {
      if (value === searchValue) return key;
    }
  }

  public mapToStr(inputArr: number[]): string[] {
    var newArr: string[] = [];
    for (let i = 0; i < inputArr.length; i++) {
      // turn value to key
      newArr.push(this.getByValue(this.waypoints, inputArr[i]!)!); //ik, ik, pocock would not be proud
    }
    return newArr;
  }

  public sortWaypoints(inputArr: string[]): string[] {
    // map each colour to its number using the map
    let numArr = this.mapToDigit(inputArr).sort((n1, n2) => n1 - n2); // [1,4,5,6,6,6]

    let min = Math.min(...numArr);

    let first = numArr.filter((x) => x == min);
    let newArr = numArr.filter((x) => x != min).reverse();

    return this.mapToStr(first.concat(newArr));
  }

  public getDistance(arr: string[]): string {
    let input = ["r"].concat(arr);

    let total = 0;

    for (let i = 0; i < input.length; i++) {
      // run steps for next unless there is no next.
      if (i == input.length - 1) {
        break;
      }

      //
      let nextStep = this.stepsToNext(input[i]!, input[i + 1]!);

      // is it negative?
      if (nextStep < 0) {
        // it is, so this means we need to find:
        // how far from the end is origin
        // how far from start is destination
        // add those numbers together

        // how far from end is our origin?

        let origin = Array.from(this.waypoints.keys()).indexOf(input[i]!);
        let fromEnd = this.waypoints.size - 1 - origin;

        let destination =
          Array.from(this.waypoints.keys()).indexOf(input[i + 1]!) + 1;
        let fromStart = destination;

        total = total + (fromEnd + fromStart);
      } else {
        total = total + nextStep;
      }
    }

    return total.toString();
  }

  async challenge2(): Promise<string> {
    let input = (await this.loadInput()).split("");
    const newArr = this.sortWaypoints(input);

    return this.getDistance(newArr);
  }
}

/**
 * (r)ed - 1 (always start here)
 * (o)range - 2
 * (y)ellow - 3
 * (g)reen - 4
 * (b)lue - 5
 * (v)iolet - 6
 */

/**
 * rybryb = 135135
 * can be sorted to
 * rrbbyy = 115533
 */

/**
 * vrvbvg = 616564
 * can be sorted to
 * rvvvbg = 166654
 */


