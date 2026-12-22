import type { ThemeListDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeListDto.type";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import { tunnelQueryKeys } from "../tunnelQueryKeys";
import { shiftThemeQuestionCount } from "./shiftThemeQuestionCount";

const THEME = {
	id: 7,
	name: "Cinéma",
	icon: "x",
	color: TunnelColorEnum.TEAL,
	isPublic: false,
	questionCountByDifficulty: [2, 1, 0, 0] as [number, number, number, number],
	usedQuestionCount: 1,
};
const OTHER_THEME = { ...THEME, id: 8, name: "Musique" };

function setup(): QueryClient {
	const queryClient = new QueryClient();
	queryClient.setQueryData<ThemeListDto>(tunnelQueryKeys.themeList(), [
		THEME,
		OTHER_THEME,
	]);
	return queryClient;
}

function readTheme(queryClient: QueryClient, themeId: number) {
	return queryClient
		.getQueryData<ThemeListDto>(tunnelQueryKeys.themeList())
		?.find(({ id }) => id === themeId);
}

describe("shiftThemeQuestionCount.ts", () => {
	describe("loaded list", () => {
		it("SHOULD count one more question in its difficulty WHEN a question is added", () => {
			const queryClient = setup();

			shiftThemeQuestionCount(
				queryClient,
				7,
				{ difficulty: DifficultyEnum.HARD, isUsed: false },
				1,
			);

			expect(readTheme(queryClient, 7)).toStrictEqual({
				...THEME,
				questionCountByDifficulty: [2, 1, 1, 0],
			});
			expect(readTheme(queryClient, 8)).toStrictEqual(OTHER_THEME);
		});

		it("SHOULD also lower the used count WHEN a used question is removed", () => {
			const queryClient = setup();

			shiftThemeQuestionCount(
				queryClient,
				7,
				{ difficulty: DifficultyEnum.EASY, isUsed: true },
				-1,
			);

			expect(readTheme(queryClient, 7)).toStrictEqual({
				...THEME,
				questionCountByDifficulty: [1, 1, 0, 0],
				usedQuestionCount: 0,
			});
		});

		it("SHOULD never go below zero WHEN the cache was already behind", () => {
			const queryClient = setup();

			shiftThemeQuestionCount(
				queryClient,
				7,
				{ difficulty: DifficultyEnum.EXTREME, isUsed: false },
				-1,
			);

			expect(
				readTheme(queryClient, 7)?.questionCountByDifficulty,
			).toStrictEqual([2, 1, 0, 0]);
		});
	});

	describe("missing list", () => {
		it("SHOULD leave the cache empty WHEN the list was never loaded", () => {
			const queryClient = new QueryClient();

			shiftThemeQuestionCount(
				queryClient,
				7,
				{ difficulty: DifficultyEnum.EASY, isUsed: false },
				1,
			);

			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeList()),
			).toBeUndefined();
		});
	});
});
