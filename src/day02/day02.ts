import { Day } from "../day.ts";


export class Day02 extends Day {
  readonly waypoints = new Map<string, number>([["r", 1], ["o", 2], ["y", 3], ["g", 4], ["b", 5], ["v", 6]])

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

    const origin = this.waypoints.get(pointA)!
    const dest = this.waypoints.get(pointB)!

    if (origin == dest) return this.waypoints.size;
    
    return dest - origin
  }

  async challenge1(): Promise<string> {
    
    let input = ["r"].concat((await this.loadInput()).split(""))
        
    let total = 0;

    for(let i = 0; i < input.length; i++){
      // run steps for next unless there is no next. 
      if(i == input.length - 1){
        break
      }

      // 
      let nextStep = this.stepsToNext(input[i]!, input[i + 1]!)

      // is it negative? 
      if (nextStep < 0) {
         // it is, so this means we need to find: 
          // how far from the end is origin
          // how far from start is destination 
          // add those numbers together

          // how far from end is our origin? 

          let origin = Array.from(this.waypoints.keys()).indexOf(input[i]!)
          let fromEnd = (this.waypoints.size -1) - origin
          //console.log(`our current origin (${origin}) is ${fromEnd} from end.`)

          let destination  = Array.from(this.waypoints.keys()).indexOf(input[i + 1]!) + 1
          let fromStart = destination
          console.log(`adding ${fromEnd} and ${fromStart}`)
          //console.log(`our current destination (${input[i + 1]}) is ${fromStart} from start`)
          total = total + (fromEnd + fromStart) 
      }
      else {
        total = total + nextStep
      }
    }

    return total.toString();
  }

  challenge2(): string {
    throw new Error("not implemented");
  }
}


// 