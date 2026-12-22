import { describe, expect, it } from "vitest";

import { computeRemainingSeconds } from "./computeRemainingSeconds";

describe("computeRemainingSeconds.ts", () => {
	describe("countdown", () => {
		it.each([
			{ reason: "a second has started", left: 1001, expected: 2 },
			{ reason: "less than a second is left", left: 10, expected: 1 },
			{ reason: "the time is up", left: -500, expected: 0 },
		])("SHOULD give $expected WHEN $reason", ({ left, expected }) => {
			expect(computeRemainingSeconds(10_000 + left, 10_000)).toBe(expected);
		});
	});
});
