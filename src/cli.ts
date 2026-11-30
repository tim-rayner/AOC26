import type { Day } from "./day.ts";

const usage = "Usage: npm run day -- 01";

function parseDay(arg: string | undefined): string | undefined {
  if (arg === undefined || !/^\d{1,2}$/.test(arg)) {
    return undefined;
  }

  const dayNumber = Number(arg);
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 12) {
    return undefined;
  }

  return String(dayNumber).padStart(2, "0");
}

function isNotImplemented(error: unknown): boolean {
  return error instanceof Error && error.message === "not implemented";
}

async function report(
  label: string,
  run: () => string | Promise<string>,
): Promise<boolean> {
  try {
    const answer = await run();
    console.log(`${label}: ${answer}`);
    return true;
  } catch (error) {
    if (isNotImplemented(error)) {
      console.log(`${label}: not implemented`);
      return true;
    }

    const message = error instanceof Error ? error.message : String(error);
    console.log(`${label}: ${message}`);
    if (error instanceof Error && error.stack !== undefined) {
      console.error(error.stack);
    }
    return false;
  }
}

function isDayConstructor(value: unknown): value is new () => Day {
  return typeof value === "function";
}

async function main(): Promise<void> {
  const day = parseDay(process.argv[2]);
  if (day === undefined) {
    const line =
      process.argv[2] === undefined ? usage : `Day must be from 01 to 12. ${usage}`;
    console.log(line);
    process.exitCode = 1;
    return;
  }

  const moduleUrl = new URL(`./day${day}/day${day}.ts`, import.meta.url);
  const loaded: unknown = await import(moduleUrl.href);
  const ctorName = `Day${day}`;
  const exported =
    typeof loaded === "object" && loaded !== null ? Reflect.get(loaded, ctorName) : undefined;

  if (!isDayConstructor(exported)) {
    throw new Error(`No ${ctorName} export in day${day}`);
  }

  const solver = new exported();
  const firstOk = await report(`Day ${day} Challenge 1`, () => solver.challenge1());
  const secondOk = await report(`Day ${day} Challenge 2`, () => solver.challenge2());
  if (!firstOk || !secondOk) {
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? (error.stack ?? error.message) : error);
  process.exitCode = 1;
});
