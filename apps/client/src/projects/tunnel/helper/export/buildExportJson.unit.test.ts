import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { describe, expect, it } from "vitest";

import type { QuestionFm } from "../../api/model/questionFm.type";
import { buildImportPreview } from "../import/buildImportPreview";
import { buildExportJson } from "./buildExportJson";
import type { ExportTheme } from "./exportTheme.type";

const KNOWN_THEMES = [
	{ id: 12, name: "Cinéma", icon: "c", color: TunnelColorEnum.TEAL },
];

function buildQuestion(overrides: Partial<QuestionFm> = {}): QuestionFm {
	return {
		id: 5,
		themeId: 12,
		difficulty: DifficultyEnum.HARD,
		statement: "Quel film ; de 1997 ?",
		answer: 'Le "Titanic"',
		explanation: "Par **James Cameron**.\nEn 1997.",
		hostNote: null,
		isUsed: true,
		isTemporary: false,
		...overrides,
	};
}

const THEMES: ExportTheme[] = [
	{
		id: 12,
		name: "Cinéma",
		questions: [
			buildQuestion(),
			buildQuestion({ id: 6, explanation: null, isUsed: false }),
		],
	},
	{ id: 13, name: "Vide", questions: [] },
];

describe("buildExportJson.ts", () => {
	describe("Export then import again", () => {
		it("SHOULD add the theme name, the id and used WHEN exporting to JSON", () => {
			// Act
			const file = JSON.parse(buildExportJson(THEMES)) as {
				themes: {
					theme_name: string;
					questions: { id: number; used: boolean }[];
				}[];
			};

			// Assert
			expect(file.themes).toHaveLength(1);
			expect(file.themes[0]?.theme_name).toBe("Cinéma");
			expect(
				file.themes[0]?.questions.map(({ id, used }) => ({ id, used })),
			).toEqual([
				{ id: 5, used: true },
				{ id: 6, used: false },
			]);
		});

		it("SHOULD be accepted by the import preview WHEN the JSON export is pasted back", () => {
			// Act
			const preview = buildImportPreview(buildExportJson(THEMES), KNOWN_THEMES);

			// Assert
			expect(preview.errors).toStrictEqual([]);
			expect(preview.questionCount).toBe(2);
		});
	});
});
