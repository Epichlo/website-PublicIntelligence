/**
 * The site must not claim what the software does not do.
 *
 * Every pattern below was on the live site until v1.1.0, and each one was false
 * or broken: nodes do connect out to the Scheduler (so "zero egress" and
 * "airgapped" were wrong), Raft and split inference were cut, the install domain
 * never existed, the dashboard showed verification results nothing measured and a
 * 16 GB machine before any node answered, and
 * HTML entities inside JavaScript strings rendered as literal "&rarr;" text.
 * Mentioning a cut feature AS cut is fine; the patterns target the claims.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const SRC = fileURLToPath(new URL(".", import.meta.url));

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

const FORBIDDEN: Array<[string, RegExp]> = [
  ["zero egress", /zero (cloud |public |network )?(telemetry )?egress/i],
  ["no egress", /no (cloud |network )egress/i],
  ["airgapped", /air-?gap/i],
  ["Raft as a running component", /Raft (consensus )?(quorum|scheduler|consensus,)|Raft consensus and/i],
  ["split inference in progress", /in flight|active sprints/i],
  ["a nonexistent install domain", /public-intelligence\.net/],
  ["a nonexistent test file", /test_tensor_pipeline|test_zenoh_integration/],
  ["an invented statistic", /~68%|240\+ passing/],
  ["an invented commit attribution", /repo commit/i],
  ["unmeasured dashboard results", /SHA-256 VERIFIED|Dampener Active|SharedMem|Sliding Window/],
  ["the wrong version", /v1\.0\.0|WARD v1\.0/],
  ["invented hardware before any node answers", /(ram|vram)_total_bytes: \d+ \* 1024/],
  ["an HTML entity in a JS string", /"&(rarr|bull|darr);|&bull;[^"\n]*",\s*$/m],
];

describe("site copy", () => {
  const files = sources(SRC);

  it("scans the site's source", () => {
    expect(files.length).toBeGreaterThan(20);
  });

  for (const [what, pattern] of FORBIDDEN) {
    it(`claims no ${what}`, () => {
      const hits = files.flatMap((file) =>
        readFileSync(file, "utf8")
          .split("\n")
          .map((line, i) => [file.slice(SRC.length) + ":" + (i + 1), line] as const)
          .filter(([, line]) => pattern.test(line))
          .map(([where]) => where),
      );
      expect(hits).toEqual([]);
    });
  }
});
