# Advent of Code 2026

My TypeScript repo for [Advent of Code 2026](https://adventofcode.com/2026).

This year is 12 days, 1 December through 12 December. Each day has a part 1 and a part 2. A new day unlocks at midnight EST, which is 05:00 UK time. There is no global leaderboard. Private leaderboards still work.

I write every solution myself. No AI on the challenge code. The day files here are empty stubs until I fill them in.

## Install

Node.js 26, the current LTS. If you use nvm, `nvm use` reads `.nvmrc`.

```bash
npm install
```

## Run a day

```bash
npm run day -- 01
```

That prints both parts:

```
Day 01 Challenge 1: not implemented
Day 01 Challenge 2: not implemented
```

Use `02` through `12` the same way. Once a challenge returns a string, that string is what gets printed after the colon.

## Inputs

Save each day's input by hand. Do not commit it, and do not commit puzzle text.

- Your input: `inputs/day01.txt`, then `inputs/day02.txt`, and so on
- A sample copied from the puzzle page, if you want one locally: `sample/day01.txt`

`inputs/` and `sample/` are gitignored. The `.gitkeep` files only hold the folders open. Anything you drop in them stays off GitHub. Last year I committed my real inputs. This year they stay on my machine. Advent of Code asks you not to publish puzzle text or your inputs, so this repo does not.

From a day class, `await this.loadInput()` reads `inputs/dayNN.txt`. `await this.loadInput("sample")` reads `sample/dayNN.txt`. If the file is not there, the error tells you the path it wanted.

## Checks

```bash
npm test
npm run typecheck
```

Each day has a Vitest file. It checks the class loads and that both challenges throw "not implemented". That stays true until I write the solution. The tests do not assert puzzle answers. When I solve a day, I update that day's test.

## Layout

```
src/day.ts            shared Day base (loadInput, challenge1, challenge2)
src/cli.ts            npm run day
src/day01/day01.ts    stub
...
src/day12/day12.ts
tests/day01.test.ts
inputs/               gitignored, your input
sample/               gitignored, optional sample
```
