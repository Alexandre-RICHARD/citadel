import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { describe, expect, it } from "vitest";

import { fromThemeListDtoToThemeListFm } from "./fromThemeListDtoToThemeListFm";

function buildTheme(overrides: Partial<ThemeDto>): ThemeDto {
	return {
		id: 1,
		name: "Cinéma",
		icon: "x",
		color: TunnelColorEnum.TEAL,
		isPublic: false,
		questionCountByDifficulty: [0, 0, 0, 0],
		usedQuestionCount: 0,
		...overrides,
	};
}

describe("fromThemeListDtoToThemeListFm.ts", () => {
	describe("mapping", () => {
		it("SHOULD return an empty list WHEN the server answered 204", () => {
			expect(fromThemeListDtoToThemeListFm(null)).toStrictEqual([]);
		});

		it("SHOULD total the questions and flag an optimistic theme", () => {
			const [theme] = fromThemeListDtoToThemeListFm([
				buildTheme({ id: -1, questionCountByDifficulty: [3, 2, 1, 4] }),
			]);

			expect({
				questionCount: theme?.questionCount,
				isTemporary: theme?.isTemporary,
			}).toStrictEqual({ questionCount: 10, isTemporary: true });
		});

		it("SHOULD sort by name ignoring accents and case, private before public WHEN two names match", () => {
			const themes = fromThemeListDtoToThemeListFm([
				buildTheme({ id: 1, name: "musique" }),
				buildTheme({ id: 2, name: "Géographie", isPublic: true }),
				buildTheme({ id: 3, name: "Cinéma" }),
				buildTheme({ id: 4, name: "geographie" }),
			]);

			expect(themes.map(({ id }) => id)).toStrictEqual([3, 4, 2, 1]);
		});
	});
});
