import path from "node:path";
import { describe, expect, it } from "vitest";
import { Day, type InputKind } from "../src/day.ts";

class ProbeDay extends Day {
  constructor() {
    super("01");
  }

  challenge1(): string {
    throw new Error("not implemented");
  }

  challenge2(): string {
    throw new Error("not implemented");
  }

  pathFor(kind?: InputKind): string {
    return kind === undefined ? this.inputPath() : this.inputPath(kind);
  }

  read(kind?: InputKind): Promise<string> {
    return kind === undefined ? this.loadInput() : this.loadInput(kind);
  }
}

describe("loadInput", () => {
  const day = new ProbeDay();

  it("points at the gitignored inputs folder", () => {
    expect(day.pathFor()).toBe(path.join(process.cwd(), "inputs", "day01.txt"));
  });

  it("points at the gitignored sample folder", () => {
    expect(day.pathFor("sample")).toBe(path.join(process.cwd(), "sample", "day01.txt"));
  });

  it("says which file is missing", async () => {
    await expect(day.read()).rejects.toThrow(/inputs[/\\]day01\.txt/);
    await expect(day.read("sample")).rejects.toThrow(/sample[/\\]day01\.txt/);
  });
});
