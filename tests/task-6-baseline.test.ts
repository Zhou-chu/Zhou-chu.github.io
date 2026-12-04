/**
 * Retired public layout selectors and admin tokens in globals.css.
 *
 * Run: node --test --experimental-strip-types tests/task-6-baseline.test.ts
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, "..");
const cssPath = resolve(projectRoot, "app", "globals.css");

function loadCss(): string {
  return readFileSync(cssPath, "utf8");
}

// ---------------------------------------------------------------------------
// Old public layout selectors removed by the redesign.
// ---------------------------------------------------------------------------
const REMOVED_SELECTORS: Array<{ name: string; pattern: RegExp }> = [
  ".site-header",
  ".hero",
  ".featured-grid",
  ".notes-layout",
  ".note-row",
  ".sidebar",
  ".reader-backdrop",
  ".reader",
  ".reader-close",
  ".reader-meta",
  ".reader-content",
  ".reader-end",
];

// ---------------------------------------------------------------------------
// Admin legacy aliases that MUST survive the rewrite.
// ---------------------------------------------------------------------------
const PRESERVED_ADMIN_TOKENS = [
  "--paper",
  "--ink",
  "--muted",
  "--line",
  "--vermillion",
  "--paper-deep",
  "--soft-shadow",
  "--olive",
  "--green",
];

// ---------------------------------------------------------------------------
// Public layout regression coverage.
// ---------------------------------------------------------------------------
describe("retired public layout selectors", () => {
  const css = loadCss();

  for (const selector of REMOVED_SELECTORS) {
    it(`${selector} stays absent from globals.css`, () => {
      const pattern = new RegExp(`\\${selector}(?![\\w-])`);
      assert.doesNotMatch(css, pattern);
    });
  }
});

// ---------------------------------------------------------------------------
// Admin preservation (should PASS both before and after rewrite)
// ---------------------------------------------------------------------------
describe("task-6 — admin legacy aliases preserved", () => {
  const css = loadCss();

  for (const tokenName of PRESERVED_ADMIN_TOKENS) {
    it(`admin token ${tokenName} must exist in globals.css`, () => {
      const re = new RegExp(`${tokenName.replace(/-/g, "\\-")}\\s*:`);
      assert.ok(
        re.test(css),
        `Admin token ${tokenName} was not found — it must be preserved`,
      );
    });
  }
});
