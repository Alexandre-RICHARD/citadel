import { describe, expect, it } from "vitest";

import { readBoundedNumber } from "./readBoundedNumber";

describe("readBoundedNumber.ts", () => {
	describe("parsing", () => {
		it.each([
			{ raw: "12", expected: 12 },
			{ raw: "0", expected: 1 },
			{ raw: "99", expected: 50 },
			{ raw: "7.6", expected: 8 },
			{ raw: "", expected: null },
			{ raw: "abc", expected: null },
		])(
			"SHOULD give $expected WHEN the input is '$raw' between 1 and 50",
			({ raw, expected }) => {
				expect(readBoundedNumber(raw, 1, 50)).toBe(expected);
			},
		);
	});
});
