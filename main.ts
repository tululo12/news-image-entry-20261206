// The world in one day: Sunday 6 December 2026 — entry program.
// Validates the bundled newspaper image and copies it, byte for byte,
// to /output/entry.png. Node standard library only; no network use.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB harness ceiling
const EXPECTED_W = 1024;
const EXPECTED_H = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

function readSource(): Buffer {
  let data: Buffer;
  try {
    data = readFileSync(sourcePath);
  } catch {
    fail("entry.png is missing beside main.ts");
  }
  if (data.length === 0) fail("entry.png is empty");
  if (data.length > MAX_BYTES) {
    fail(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
  }
  return data;
}

function checkPngHeader(data: Buffer): void {
  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (data.length < 33) fail("entry.png is too short to be a PNG");
  for (let i = 0; i < signature.length; i++) {
    if (data[i] !== signature[i]) fail("entry.png lacks the PNG signature");
  }
  // First chunk must be IHDR: length 13, type "IHDR", then width/height.
  const chunkLength = data.readUInt32BE(8);
  const chunkType = data.toString("ascii", 12, 16);
  if (chunkType !== "IHDR" || chunkLength !== 13) {
    fail("entry.png does not start with a valid IHDR chunk");
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width !== EXPECTED_W || height !== EXPECTED_H) {
    fail(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  // IEND trailer: the final 12 bytes carry the empty IEND chunk.
  const tail = data.toString("ascii", data.length - 8, data.length - 4);
  if (tail !== "IEND") fail("entry.png has no IEND trailer");
}

function digest(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function main(): void {
  const data = readSource();
  checkPngHeader(data);
  const before = digest(data);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, data);
  chmodSync(outputPath, 0o644);

  const written = readFileSync(outputPath);
  if (written.length !== data.length || digest(written) !== before) {
    fail("copied entry.png differs from the bundled image");
  }
  console.log(
    `entry.png copied: ${written.length} bytes, sha256 ${before}`,
  );
}

main();
