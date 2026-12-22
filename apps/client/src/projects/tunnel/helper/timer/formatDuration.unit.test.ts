import { describe, expect, it } from "vitest";

import { formatDuration } from "./formatDuration";

describe("formatDuration.ts", () => {
	describe("minutes and hours", () => {
		it.each([
			{ ms: 0, expected: "0 min" },
			{ ms: 12 * 60_000 + 59_000, expected: "12 min" },
			{ ms: 65 * 60_000, expected: "1 h 05" },
		])(
			"SHOULD read $expected WHEN the duration is $ms ms",
			({ ms, expected }) => {
				expect(formatDuration(ms)).toBe(expected);
			},
		);
	});
});
