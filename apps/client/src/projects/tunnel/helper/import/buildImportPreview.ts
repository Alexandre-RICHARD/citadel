import { capitalizeFirstLetter } from "@citadel/common/src/universal/string/capitalizeFirstLetter";
import { importQuestionsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodySchema";
import { fromZodIssueToValidationIssueDto } from "@citadel/specs/src/specUtils/error/fromZodIssueToValidationIssueDto";
import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum";
import type { ValidationIssueDto } from "@citadel/specs/src/specUtils/error/validationIssueDto.type";

import { getIssueFieldName } from "../../../../common/api/error/getIssueFieldName";
import { getValidationIssuePhrase } from "../../../../common/api/error/getValidationIssuePhrase";
import type { ThemeFm } from "../../api/model/themeFm.type";
import { tunnelFieldLabels } from "../../api/tunnelFieldLabels";
import type { ImportPreview } from "./importPreview.type";
import type { ImportPreviewTheme } from "./importPreviewTheme.type";

type KnownTheme = Pick<ThemeFm, "id" | "name" | "icon" | "color">;

const LIST_FIELDS = new Set(["themes", "questions"]);

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPath(root: unknown, path: (string | number)[]): unknown {
	return path.reduce<unknown>(
		(value, key) =>
			isRecord(value) || Array.isArray(value)
				? (value as Record<string | number, unknown>)[key]
				: undefined,
		root,
	);
}

function readBlocks(raw: unknown): unknown[] {
	return isRecord(raw) && Array.isArray(raw.themes) ? raw.themes : [];
}

function readThemeId(block: unknown): number | null {
	return isRecord(block) &&
		typeof block.theme_id === "number" &&
		Number.isInteger(block.theme_id)
		? block.theme_id
		: null;
}

// Où se trouve l'erreur : « Bloc 1 (thème 12), question 3 », ou « Fichier » pour ce qui porte sur tout le fichier
function locate(raw: unknown, path: (string | number)[]): string {
	const [root, blockIndex, , questionIndex] = path;
	if (root !== "themes" || typeof blockIndex !== "number") return "Fichier";
	const themeId = readThemeId(readBlocks(raw)[blockIndex]);
	const block = `Bloc ${blockIndex + 1}${themeId === null ? "" : ` (thème ${themeId})`}`;
	return typeof questionIndex === "number"
		? `${block}, question ${questionIndex + 1}`
		: block;
}

function describeIssue(raw: unknown, issue: ValidationIssueDto): string {
	if (issue.path.length === 0 && issue.code === ValidationIssueCodeEnum.TOO_BIG)
		return `Le fichier contient plus de ${issue.limit ?? 0} questions : le découper en plusieurs imports.`;
	const fieldName = getIssueFieldName(issue.path);
	const label =
		fieldName === undefined
			? "ce champ"
			: (tunnelFieldLabels[fieldName] ?? fieldName);
	let phrase = getValidationIssuePhrase(issue);
	if (readPath(raw, issue.path) === undefined) phrase = "manque";
	else if (
		fieldName !== undefined &&
		LIST_FIELDS.has(fieldName) &&
		issue.code === ValidationIssueCodeEnum.TOO_SMALL
	)
		phrase = "est vide";
	return `${locate(raw, issue.path)} : ${label} ${phrase}.`;
}

// Les questions au niveau valide, par thème : l'aperçu se montre même quand le fichier a des erreurs
function countByTheme(
	raw: unknown,
	knownThemes: readonly KnownTheme[],
): ImportPreviewTheme[] {
	const previews = new Map<number, ImportPreviewTheme>();
	for (const block of readBlocks(raw)) {
		const themeId = readThemeId(block);
		if (themeId === null || !isRecord(block)) continue;
		const known = knownThemes.find(({ id }) => id === themeId);
		const preview = previews.get(themeId) ?? {
			themeId,
			theme: known
				? { name: known.name, icon: known.icon, color: known.color }
				: null,
			countByDifficulty: [0, 0, 0, 0],
		};
		const questions = Array.isArray(block.questions) ? block.questions : [];
		for (const question of questions) {
			const difficulty = isRecord(question) ? question.difficulty : undefined;
			if (
				difficulty === 1 ||
				difficulty === 2 ||
				difficulty === 3 ||
				difficulty === 4
			)
				preview.countByDifficulty[difficulty - 1] += 1;
		}
		previews.set(themeId, preview);
	}
	return [...previews.values()];
}

function listUnknownThemes(
	raw: unknown,
	themes: ImportPreviewTheme[],
): string[] {
	return readBlocks(raw).flatMap((block, index) => {
		const themeId = readThemeId(block);
		const isUnknown =
			themeId !== null &&
			themes.some(
				(preview) => preview.themeId === themeId && preview.theme === null,
			);
		return isUnknown
			? [
					`Bloc ${index + 1} : le thème ${themeId} n'existe pas, ou c'est le thème privé de quelqu'un d'autre.`,
				]
			: [];
	});
}

/**
 * Relit le fichier d'import avant l'envoi, avec le schéma de l'endpoint et la liste des thèmes visibles : le serveur
 * refuserait de même un niveau hors de 1 à 4, un champ vide ou un thème inconnu. Toutes les erreurs sont listées d'un coup
 */
export function buildImportPreview(
	text: string,
	knownThemes: readonly KnownTheme[],
): ImportPreview {
	let raw: unknown;
	try {
		raw = JSON.parse(text);
	} catch {
		return {
			body: null,
			themes: [],
			questionCount: 0,
			errors: [
				"Ce n'est pas du JSON valide : vérifier les virgules, les guillemets et les accolades.",
			],
		};
	}

	const themes = countByTheme(raw, knownThemes);
	const questionCount = themes.reduce(
		(total, { countByDifficulty }) =>
			total + countByDifficulty.reduce((sum, count) => sum + count, 0),
		0,
	);
	const result = importQuestionsBodySchema.safeParse(raw);
	const errors = [
		...(result.success
			? []
			: result.error.issues.map((issue) =>
					capitalizeFirstLetter(
						describeIssue(raw, fromZodIssueToValidationIssueDto(issue)),
					),
				)),
		...listUnknownThemes(raw, themes),
	];

	return {
		body: result.success && errors.length === 0 ? result.data : null,
		themes,
		questionCount,
		errors,
	};
}
