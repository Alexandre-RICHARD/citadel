import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { describe, expect, it } from "vitest";

import { buildImportPreview } from "./buildImportPreview";

const KNOWN_THEMES = [
	{ id: 12, name: "Cinéma", icon: "c", color: TunnelColorEnum.TEAL },
	{ id: 13, name: "Musique", icon: "m", color: TunnelColorEnum.PINK },
];

function buildQuestion(difficulty: unknown, overrides: object = {}) {
	return {
		difficulty,
		statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
		answer: "Titanic",
		...overrides,
	};
}

function buildFile(themes: unknown): string {
	return JSON.stringify({ format: "le-tunnel", version: 1, themes });
}

describe("buildImportPreview.ts", () => {
	describe("valid file", () => {
		it("SHOULD count the questions by theme and difficulty and return the body to send", () => {
			const preview = buildImportPreview(
				buildFile([
					{ theme_id: 12, questions: [buildQuestion(1), buildQuestion(4)] },
					{ theme_id: 13, questions: [buildQuestion(2)] },
					{ theme_id: 12, questions: [buildQuestion(1)] },
				]),
				KNOWN_THEMES,
			);

			expect(preview.errors).toStrictEqual([]);
			expect(preview.questionCount).toBe(4);
			expect(preview.themes).toStrictEqual([
				{
					themeId: 12,
					theme: { name: "Cinéma", icon: "c", color: TunnelColorEnum.TEAL },
					countByDifficulty: [2, 0, 0, 1],
				},
				{
					themeId: 13,
					theme: { name: "Musique", icon: "m", color: TunnelColorEnum.PINK },
					countByDifficulty: [0, 1, 0, 0],
				},
			]);
			expect(preview.body?.themes[0]?.questions[0]?.explanation).toBeNull();
		});

		it("SHOULD ignore the fields added by the export", () => {
			const preview = buildImportPreview(
				buildFile([
					{
						theme_id: 12,
						theme_name: "Cinéma",
						questions: [buildQuestion(1, { id: 4, used: true })],
					},
				]),
				KNOWN_THEMES,
			);

			expect(preview.errors).toStrictEqual([]);
			expect(preview.body).not.toBeNull();
		});
	});

	describe("invalid file", () => {
		it("SHOULD say so WHEN the text is not JSON", () => {
			const preview = buildImportPreview("{ themes: ", KNOWN_THEMES);

			expect(preview.body).toBeNull();
			expect(preview.errors).toHaveLength(1);
		});

		it("SHOULD list every error with its place in the file, and still count the valid questions", () => {
			const preview = buildImportPreview(
				buildFile([
					{
						theme_id: 12,
						questions: [
							buildQuestion(7),
							buildQuestion(1, { answer: undefined }),
							buildQuestion(2),
						],
					},
				]),
				KNOWN_THEMES,
			);

			expect(preview.body).toBeNull();
			expect(preview.errors).toStrictEqual([
				"Bloc 1 (thème 12), question 1 : le niveau n'est pas valide.",
				"Bloc 1 (thème 12), question 2 : la réponse manque.",
			]);
			expect(preview.themes[0]?.countByDifficulty).toStrictEqual([1, 1, 0, 0]);
		});

		it("SHOULD refuse a theme that is neither one of the account nor public", () => {
			const preview = buildImportPreview(
				buildFile([{ theme_id: 99, questions: [buildQuestion(1)] }]),
				KNOWN_THEMES,
			);

			expect(preview.body).toBeNull();
			expect(preview.themes[0]?.theme).toBeNull();
			expect(preview.errors).toStrictEqual([
				"Bloc 1 : le thème 99 n'existe pas, ou c'est le thème privé de quelqu'un d'autre.",
			]);
		});

		it("SHOULD flag an empty list of questions and a wrong format", () => {
			const preview = buildImportPreview(
				JSON.stringify({
					format: "csv",
					version: 1,
					themes: [{ theme_id: 12, questions: [] }],
				}),
				KNOWN_THEMES,
			);

			expect(preview.errors).toStrictEqual([
				"Fichier : le format n'est pas valide.",
				"Bloc 1 (thème 12) : la liste des questions est vide.",
			]);
		});
	});

	describe("csv file", () => {
		const HEADER = "theme_id;difficulty;statement;answer;explanation";

		it("SHOULD build the same body as a JSON file WHEN the CSV is valid", () => {
			// Arrange
			const text = [
				HEADER,
				"12;1;Quel film de 1997 ?;Titanic;Réalisé par **James Cameron**.",
				"13;2;Qui chante Thriller ?;Michael Jackson;",
			].join("\r\n");

			// Act
			const preview = buildImportPreview(text, KNOWN_THEMES);

			// Assert
			expect(preview.errors).toStrictEqual([]);
			expect(preview.questionCount).toBe(2);
			expect(preview.body?.themes).toStrictEqual([
				{
					theme_id: 12,
					questions: [
						{
							difficulty: 1,
							statement: "Quel film de 1997 ?",
							answer: "Titanic",
							explanation: "Réalisé par **James Cameron**.",
						},
					],
				},
				{
					theme_id: 13,
					questions: [
						{
							difficulty: 2,
							statement: "Qui chante Thriller ?",
							answer: "Michael Jackson",
							explanation: null,
						},
					],
				},
			]);
		});

		it("SHOULD locate errors by line WHEN a row is invalid", () => {
			// Arrange
			const text = [
				HEADER,
				"12;1;Énoncé;Réponse;",
				"12;7;Énoncé;;",
				"99;1;Énoncé;Réponse;",
			].join("\n");

			// Act
			const preview = buildImportPreview(text, KNOWN_THEMES);

			// Assert
			expect(preview.body).toBeNull();
			expect(preview.errors).toStrictEqual([
				"Ligne 3 (thème 12) : le niveau n'est pas valide.",
				"Ligne 3 (thème 12) : la réponse manque.",
				"Ligne 4 : le thème 99 n'existe pas, ou c'est le thème privé de quelqu'un d'autre.",
			]);
		});

		it("SHOULD ask for the column names WHEN the first line lacks them", () => {
			// Act
			const preview = buildImportPreview("12;1;Énoncé;Réponse", KNOWN_THEMES);

			// Assert
			expect(preview.errors).toStrictEqual([
				"La première ligne doit nommer les colonnes theme_id;difficulty;statement;answer;explanation : il manque theme_id, difficulty, statement, answer.",
			]);
		});
	});
});
