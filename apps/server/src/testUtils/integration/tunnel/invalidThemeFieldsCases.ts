import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum.ts";
import type { ValidationIssueDto } from "@citadel/specs/src/specUtils/error/validationIssueDto.type.ts";

const VALID_FIELDS = { name: "Cinéma", icon: "🎬", color: "teal" };

const COLOR_ISSUE = {
	code: ValidationIssueCodeEnum.INVALID_VALUE,
	message:
		"Color should be one of: red, orange, gold, green, teal, blue, indigo, violet, pink, slate",
};

// Les raisons de refuser les champs d'un thème : chaque cas part de champs valides et en casse un seul
export const INVALID_THEME_FIELDS_CASES: {
	reason: string;
	body: Record<string, unknown>;
	issue: ValidationIssueDto;
}[] = [
	{
		reason: "the name is empty",
		body: { ...VALID_FIELDS, name: " " },
		issue: {
			path: ["name"],
			code: ValidationIssueCodeEnum.TOO_SHORT,
			limit: 1,
			message: "Name should contain at least 1 character",
		},
	},
	{
		reason: "the name exceeds 100 characters",
		body: { ...VALID_FIELDS, name: "Cinéma ".repeat(15).slice(0, 101) },
		issue: {
			path: ["name"],
			code: ValidationIssueCodeEnum.TOO_LONG,
			limit: 100,
			message: "Name should contain at most 100 characters",
		},
	},
	{
		reason: "the icon is a letter",
		body: { ...VALID_FIELDS, icon: "C" },
		issue: {
			path: ["icon"],
			code: ValidationIssueCodeEnum.INVALID_FORMAT,
			message: "Icon should be a single emoji",
		},
	},
	{
		reason: "the icon holds two emojis",
		body: { ...VALID_FIELDS, icon: "🎬🎵" },
		issue: {
			path: ["icon"],
			code: ValidationIssueCodeEnum.INVALID_FORMAT,
			message: "Icon should be a single emoji",
		},
	},
	{
		reason: "the icon is missing",
		body: { name: "Cinéma", color: "teal" },
		issue: {
			path: ["icon"],
			code: ValidationIssueCodeEnum.INVALID_TYPE,
			message: "Icon should be a string",
		},
	},
	{
		reason: "the color is an hexadecimal code",
		body: { ...VALID_FIELDS, color: "#35D3C0" },
		issue: { path: ["color"], ...COLOR_ISSUE },
	},
	{
		reason: "the color is missing",
		body: { name: "Cinéma", icon: "🎬" },
		issue: { path: ["color"], ...COLOR_ISSUE },
	},
];
