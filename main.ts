// Entrants 1210 — entry program.
//
// Copies BOUNTY.json from the repository directory into the output
// directory, byte for byte, after checking the file is valid JSON that
// actually names at least one bounty. Nothing else is written: the house
// reads the named bounties itself from make.fun's own database.
//
// Pure Node, no dependencies, no network access.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(message: string): never {
  console.error(`entrants-1210: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, "BOUNTY.json");
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath} — is BOUNTY.json at the repository root?`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (error) {
  fail(`BOUNTY.json is not valid JSON: ${(error as Error).message}`);
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("BOUNTY.json must be a JSON object with a \"bounties\" list or a \"url\"");
}

const record = parsed as Record<string, unknown>;
const hasBounties = record.bounties !== undefined;
const hasUrl = record.url !== undefined;

if (hasBounties && hasUrl) {
  fail("BOUNTY.json must name bounties or a url, not both");
}
if (hasBounties) {
  const list = record.bounties;
  // Each item must look like a make.fun bounty: a full page address, a
  // bare slug, or the lowercase uuid make.fun gave it. Anything else is
  // refused by the house at submit time, so fail fast here instead.
  const looksLikeBounty = (item: unknown): boolean => {
    if (typeof item !== "string" || item.trim().length === 0) return false;
    const text = item.trim();
    if (/^https?:\/\/([a-z0-9-]+\.)*make\.fun\/(bounty|c)\/\S+$/i.test(text)) return true;
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(text)) return true;
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(text)) return true;
    return false;
  };
  const ok =
    Array.isArray(list) &&
    list.length > 0 &&
    list.every(looksLikeBounty);
  if (!ok) {
    fail("\"bounties\" must be a non-empty list of make.fun bounty addresses, slugs or ids");
  }
} else if (hasUrl) {
  const url = record.url;
  const ok =
    typeof url === "string" &&
    /^https?:\/\/([a-z0-9-]+\.)*make\.fun\/(bounty|c)\/\S+$/i.test(url.trim());
  if (!ok) {
    fail("\"url\" must be a make.fun bounty address");
  }
} else {
  fail("BOUNTY.json names no bounty: give a \"bounties\" list or a \"url\"");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "BOUNTY.json"), raw);
console.log(`entrants-1210: copied BOUNTY.json (${raw.length} bytes) to ${OUTPUT_DIR}`);
