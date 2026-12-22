import { describe, expect, it } from "vitest";

import { describeThemeDeletion } from "./describeThemeDeletion";

describe("describeThemeDeletion.ts", () => {
	describe("questions of the theme", () => {
		it.each([
			{
				questionCount: 0,
				expected:
					"Il ne contient aucune question. Les parties déjà préparées gardent leurs questions.",
			},
			{
				questionCount: 1,
				expected:
					"Sa question sera supprimée définitivement. Les parties déjà préparées gardent leurs questions.",
			},
			{
				questionCount: 12,
				expected:
					"Ses 12 questions seront supprimées définitivement. Les parties déjà préparées gardent leurs questions.",
			},
		])(
			"SHOULD announce $expected WHEN the theme has $questionCount questions",
			({ questionCount, expected }) => {
				expect(describeThemeDeletion(questionCount)).toBe(expected);
			},
		);
	});
});
