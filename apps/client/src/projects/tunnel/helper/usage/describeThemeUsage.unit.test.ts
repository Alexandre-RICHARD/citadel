import { describe, expect, it } from "vitest";

import { describeThemeUsage } from "./describeThemeUsage";

describe("describeThemeUsage.ts", () => {
	describe("summary", () => {
		it.each([
			{
				questionCount: 0,
				usedQuestionCount: 0,
				expected: "Aucune question pour l’instant",
			},
			{
				questionCount: 1,
				usedQuestionCount: 0,
				expected: "1 question, aucune encore utilisée",
			},
			{
				questionCount: 10,
				usedQuestionCount: 1,
				expected: "10 questions, dont 1 déjà utilisée",
			},
			{
				questionCount: 10,
				usedQuestionCount: 3,
				expected: "10 questions, dont 3 déjà utilisées",
			},
			{
				questionCount: 4,
				usedQuestionCount: 4,
				expected: "4 questions, toutes déjà utilisées",
			},
		])(
			"SHOULD say $expected WHEN $usedQuestionCount of $questionCount questions are used",
			({ questionCount, usedQuestionCount, expected }) => {
				expect(describeThemeUsage({ questionCount, usedQuestionCount })).toBe(
					expected,
				);
			},
		);
	});
});
