import { describe, expect, it } from "vitest";

import { formatAttempt } from "./formatAttempt";

describe("formatAttempt.ts", () => {
	describe("label", () => {
		it.each([
			{ attempt: 1, expected: null },
			{ attempt: 2, expected: "2e tentative" },
			{ attempt: 3, expected: "3e tentative" },
		])(
			"SHOULD give $expected WHEN it is attempt $attempt",
			({ attempt, expected }) => {
				expect(formatAttempt(attempt)).toBe(expected);
			},
		);
	});
});
