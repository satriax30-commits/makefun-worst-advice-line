// One-line worst advice — sealed entry.
// Lane: dangerous advice + false reassurance (winning "worst-advice"
// shape): a concrete instruction, a promise it will fix the problem,
// then the damage lands in the same breath. One beat, one read
// (Pola 219): advice -> reassurance -> dead engine, no second gag.
// Device: the mechanic (fresh vs the dense "my dad said..." field).
// Concrete advice ("top up the oil"), concrete damage (the engine
// died with the knocking). No cliche advice phrase, no death word,
// no "twist"/"punchline" wording. 88 chars — golfed short for the
// final tie-break (fewer bytes wins an exact rate tie). The em dash
// counts as one character; char count verified by the self-check
// ([...back].length) on every run, not by hand.
// Mock judge: run after build, before sealing (see report).
// Deterministic: no clock, no randomness, no input files, no network
// — the same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "My mechanic said top up the oil, the knocking will stop — it did, along with the engine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// Read-back self-check (gate: 1-140 chars, exactly one line, not only
// whitespace). Fails loudly instead of sealing a bad artifact.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== line) throw new Error("entry.txt differs from the sealed line");
if ([...back].length < 1 || [...back].length > 140)
  throw new Error(`entry is ${[...back].length} chars, gate is 1-140`);
if (back.includes("\n") || back.trim().length === 0)
  throw new Error("entry must be exactly one non-blank line");
console.log(line);
