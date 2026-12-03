import { Day } from "../day.ts";
export class Day01 extends Day {
  constructor() {
    super("01");
  }

  // all crates have been labeled with an ID number. This ID number is for the type of resource they contain. 
  // the Elves have even found a list of each container's ID number (input)

  // The issue: nobody holds the map for what ID is what Resource... 
  
  // Task 1: Find the 3 most common IDs that appear, as the elves know they had LOTS of "contraptions", "gizmos", and "apparatuses" then multiply together those IDs


public getMostFrequent<T>(arr: T[]): T | undefined {
  if (arr.length === 0) return undefined;

  const counts = new Map<T, number>();
  let maxCount = 0;
  let mostFrequent = arr[0];

  for (const item of arr) {
    const count = (counts.get(item) ?? 0) + 1;
    counts.set(item, count);

    if (count > maxCount) {
      maxCount = count;
      mostFrequent = item;
    }
  }

  return mostFrequent;
}


  public getLeastFrequent<T>(arr: T[]): T | undefined {
  return [...arr.reduce((r, n) => // create a map of occurrences
    r.set(n, (r.get(n) || 0) + 1), new Map()
  )]
  .reduce((r, v) => v[1] < r[1] ? v : r)[0]; // get the the item that appear less times
  }

  async challenge1(): Promise<string> {
    let input = this.formatInput((await this.loadInput()))   
    const top3: number[] = []

    while(top3.length < 3){
      top3.push(this.getMostFrequent(input)!)
      input = input.filter(x => x != this.getMostFrequent(input))
    }

    return (top3[0]! * top3[1]! * top3[2]!).toString()
  } 

  async challenge2(): Promise<string> {

    let input = this.formatInput((await this.loadInput()))
    const bottom3: number[] = []

    while(bottom3.length < 3){
      bottom3.push(this.getLeastFrequent(input)!)
      input = input.filter(x => x != this.getLeastFrequent(input))
    }
    
    return (bottom3[0]! * bottom3[1]! * bottom3[2]!).toString();
  }
}
