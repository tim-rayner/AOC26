import { readFile } from "node:fs/promises";
import path from "node:path";

export type InputKind = "inputs" | "sample";

export abstract class Day {
  protected readonly day: string;

  constructor(day: string) {
    this.day = day;
  }

  protected inputPath(kind: InputKind = "inputs"): string {
    return path.join(process.cwd(), kind, `day${this.day}.txt`);
  }

  protected async loadInput(kind: InputKind = "inputs"): Promise<string> {
    const filePath = this.inputPath(kind);
    try {
      return await readFile(filePath, "utf8");
    } catch (error) {
      if (isMissingFile(error)) {
        throw new Error(
          `Missing ${kind} file for day ${this.day}. Save it as ${filePath}`,
        );
      }
      throw error;
    }
  }

  protected formatInput(raw: string): number[]{
    return raw
    .split(/\r?\n/)
    .map(line => line.trim()) 
    .filter(Boolean)          
    .map(Number);   
  }

  abstract challenge1(): string | Promise<string>;
  abstract challenge2(): string | Promise<string>;
}

function isMissingFile(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "ENOENT"
  );
}
