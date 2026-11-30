import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const execFileAsync = promisify(execFile);

describe("cli", () => {
  it("prints both challenges for day 01", async () => {
    const { stdout } = await execFileAsync(process.execPath, ["src/cli.ts", "01"], {
      cwd: process.cwd(),
    });

    expect(stdout).toBe(
      "Day 01 Challenge 1: not implemented\nDay 01 Challenge 2: not implemented\n",
    );
  });

  it("accepts a single digit day", async () => {
    const { stdout } = await execFileAsync(process.execPath, ["src/cli.ts", "1"], {
      cwd: process.cwd(),
    });

    expect(stdout).toBe(
      "Day 01 Challenge 1: not implemented\nDay 01 Challenge 2: not implemented\n",
    );
  });

  it("rejects a day outside 01 to 12", async () => {
    const error = await execFileAsync(process.execPath, ["src/cli.ts", "13"], {
      cwd: process.cwd(),
    }).then(
      () => {
        throw new Error("expected the runner to fail");
      },
      (caught: unknown) => caught,
    );

    expect(error).toMatchObject({ code: 1 });
    expect(String((error as { stdout?: string }).stdout)).toContain(
      "Day must be from 01 to 12.",
    );
  });
});
