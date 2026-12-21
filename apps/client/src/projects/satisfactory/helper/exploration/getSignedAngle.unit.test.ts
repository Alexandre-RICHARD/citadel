import { describe, expect, it } from "vitest";

import { getSignedAngle } from "./getSignedAngle";

describe("getSignedAngle.ts", () => {
	describe("shortest turn", () => {
		it.each([
			{ from: 10, to: 40, expected: 30 },
			{ from: 40, to: 10, expected: -30 },
			{ from: 350, to: 10, expected: 20 },
			{ from: 10, to: 350, expected: -20 },
			{ from: 0, to: 180, expected: 180 },
		])(
			"SHOULD be $expected WHEN turning from $from to $to",
			({ from, to, expected }) => {
				expect(getSignedAngle(from, to)).toBe(expected);
			},
		);
	});
});
