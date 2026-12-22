import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum.ts";
import type { ValidationIssueDto } from "@citadel/specs/src/specUtils/error/validationIssueDto.type.ts";

import { VALID_QUESTION_FIELDS } from "./validQuestionFields.ts";

const DIFFICULTY_ISSUE = {
	path: ["difficulty"],
	code: ValidationIssueCodeEnum.INVALID_VALUE,
	message: "Difficulty should be 1, 2, 3 or 4",
};

// Les raisons de refuser les champs d'une question : chaque cas part de champs valides et en casse un seul
export const INVALID_QUESTION_FIELDS_CASES: {
	reason: string;
	body: Record<string, unknown>;
	issue: ValidationIssueDto;
}[] = [
	{
		reason: "the difficulty is 0",
		body: { ...VALID_QUESTION_FIELDS, difficulty: 0 },
		issue: DIFFICULTY_ISSUE,
	},
	{
		reason: "the difficulty is 5",
		body: { ...VALID_QUESTION_FIELDS, difficulty: 5 },
		issue: DIFFICULTY_ISSUE,
	},
	{
		reason: "the difficulty is text",
		body: { ...VALID_QUESTION_FIELDS, difficulty: "2" },
		issue: DIFFICULTY_ISSUE,
	},
	{
		reason: "the statement is empty",
		body: { ...VALID_QUESTION_FIELDS, statement: "  " },
		issue: {
			path: ["statement"],
			code: ValidationIssueCodeEnum.TOO_SHORT,
			limit: 1,
			message: "Statement should contain at least 1 character",
		},
	},
	{
		reason: "the statement exceeds 1000 characters",
		body: { ...VALID_QUESTION_FIELDS, statement: "a".repeat(1001) },
		issue: {
			path: ["statement"],
			code: ValidationIssueCodeEnum.TOO_LONG,
			limit: 1000,
			message: "Statement should contain at most 1000 characters",
		},
	},
	{
		reason: "the answer is missing",
		body: { ...VALID_QUESTION_FIELDS, answer: undefined },
		issue: {
			path: ["answer"],
			code: ValidationIssueCodeEnum.INVALID_TYPE,
			message: "Answer should be a string",
		},
	},
	{
		reason: "the answer exceeds 255 characters",
		body: { ...VALID_QUESTION_FIELDS, answer: "a".repeat(256) },
		issue: {
			path: ["answer"],
			code: ValidationIssueCodeEnum.TOO_LONG,
			limit: 255,
			message: "Answer should contain at most 255 characters",
		},
	},
	{
		reason: "the host note exceeds 1000 characters",
		body: { ...VALID_QUESTION_FIELDS, hostNote: "a".repeat(1001) },
		issue: {
			path: ["hostNote"],
			code: ValidationIssueCodeEnum.TOO_LONG,
			limit: 1000,
			message: "Host note should contain at most 1000 characters",
		},
	},
];
