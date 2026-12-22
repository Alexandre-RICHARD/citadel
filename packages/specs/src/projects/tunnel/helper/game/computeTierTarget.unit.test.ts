import { describe, expect, it } from "vitest";

import { computeTierTarget } from "./computeTierTarget.ts";

describe("computeTierTarget.ts", () => {
	describe("target", () => {
		it.each([
			{ percent: 60, expected: 30 },
			{ percent: 80, expected: 40 },
			{ percent: 65, expected: 33 },
		])(
			"SHOULD give $expected points WHEN 300 points are shared by 6 teams at $percent %",
			({ percent, expected }) => {
				expect(computeTierTarget(300, 6, percent)).toBe(expected);
			},
		);

		it("SHOULD give 0 WHEN there is no team yet", () => {
			expect(computeTierTarget(300, 0, 60)).toBe(0);
		});
	});
});
