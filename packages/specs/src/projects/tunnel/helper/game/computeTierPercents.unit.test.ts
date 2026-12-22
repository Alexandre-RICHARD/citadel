import { describe, expect, it } from "vitest";

import { computeTierPercents } from "./computeTierPercents.ts";

describe("computeTierPercents.ts", () => {
	describe("tiers", () => {
		it.each([
			{ first: 60, expected: [60, 80, 100, 120] },
			{ first: 65, expected: [65, 83, 101, 120] },
			{ first: 119, expected: [119, 119, 119, 120] },
		])(
			"SHOULD give $expected WHEN the first tier is $first %",
			({ first, expected }) => {
				expect(computeTierPercents(first)).toEqual(expected);
			},
		);
	});
});
