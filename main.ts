import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TextDecoder } from "node:util";

try {
  const sourceBytes = readFileSync(new URL("./entry.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(sourceBytes);
  const word = source.slice(0, -1);
  const characterCount = [...word].length;

  if (
    !source.endsWith("\n") ||
    characterCount < 1 ||
    characterCount > 280 ||
    word.trim().length === 0 ||
    word !== word.trim() ||
    /\s/u.test(word) ||
    /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(word) ||
    !/^\p{L}[\p{L}\p{M}]*$/u.test(word)
  ) {
    throw new Error(
      "entry.txt must contain one word of 1–280 Unicode code points using only letters and combining marks, no whitespace, punctuation, controls, formatting, or line separators, and exactly one final LF.",
    );
  }

  const configuredDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  let outputDirectory = fileURLToPath(new URL("./output/", import.meta.url));

  if (configuredDirectory !== undefined) {
    if (configuredDirectory.length === 0) {
      throw new Error(
        "MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.",
      );
    }

    outputDirectory = resolve(
      fileURLToPath(new URL("./", import.meta.url)),
      configuredDirectory,
    );

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }
  } else {
    mkdirSync(outputDirectory, { recursive: true });
  }

  const outputFile = join(outputDirectory, "entry.txt");
  writeFileSync(outputFile, sourceBytes);
  chmodSync(outputFile, 0o644);
  process.stdout.write(sourceBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the word: ${detail}\n`);
  process.exitCode = 1;
}
