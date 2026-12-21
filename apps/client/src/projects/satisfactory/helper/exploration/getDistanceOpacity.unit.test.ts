import { describe, expect, it } from "vitest";

import { getDistanceOpacity } from "./getDistanceOpacity";

describe("getDistanceOpacity.ts", () => {
	describe("fading", () => {
		it.each([
			{ distance: 0, expected: 1 },
			{ distance: 100, expected: 1 },
			{ distance: 200, expected: 0.9 },
			{ distance: 550, expected: 0.55 },
			{ distance: 1000, expected: 0.1 },
			{ distance: 1200, expected: 0.1 },
		])("SHOULD be $expected WHEN at $distance m", ({ distance, expected }) => {
			expect(getDistanceOpacity(distance)).toBeCloseTo(expected);
		});
	});
});
