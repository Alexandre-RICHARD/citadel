import { describe, expect, it } from "vitest";

import { getBearing } from "./getBearing";

const ORIGIN = { x: 0, y: 0, z: 0 };

describe("getBearing.ts", () => {
	describe("compass directions", () => {
		it.each([
			{ direction: "north", x: 0, y: -10, expected: 0 },
			{ direction: "east", x: 10, y: 0, expected: 90 },
			{ direction: "south", x: 0, y: 10, expected: 180 },
			{ direction: "west", x: -10, y: 0, expected: 270 },
		])(
			"SHOULD be $expected WHEN the target is $direction",
			({ x, y, expected }) => {
				expect(getBearing(ORIGIN, { x, y, z: 0 })).toBeCloseTo(expected);
			},
		);
	});
});
