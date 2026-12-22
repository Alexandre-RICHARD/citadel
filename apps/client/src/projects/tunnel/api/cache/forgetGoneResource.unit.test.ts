import type { QuestionListDto } from "@citadel/specs/src/projects/tunnel/dto/question/questionListDto.type";
import type { ThemeListDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeListDto.type";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";

import { ApiError } from "../../../../common/api/error/ApiError";
import { tunnelQueryKeys } from "../tunnelQueryKeys";
import { forgetGoneResource } from "./forgetGoneResource";

const THEME = {
	id: 7,
	name: "Cinéma",
	icon: "x",
	color: TunnelColorEnum.TEAL,
	isPublic: false,
	questionCountByDifficulty: [2, 0, 0, 0] as [number, number, number, number],
	usedQuestionCount: 0,
};
const QUESTION = {
	id: 3,
	themeId: 7,
	difficulty: DifficultyEnum.EASY,
	statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
	answer: "Titanic",
	explanation: null,
	hostNote: null,
	isUsed: false,
	createdAt: "2026-12-20T10:00:00.000Z",
	updatedAt: "2026-12-20T10:00:00.000Z",
};
const OTHER_QUESTION = { ...QUESTION, id: 4 };

function setup(): QueryClient {
	const queryClient = new QueryClient();
	queryClient.setQueryData<ThemeListDto>(tunnelQueryKeys.themeList(), [THEME]);
	queryClient.setQueryData<QuestionListDto>(tunnelQueryKeys.themeQuestions(7), [
		QUESTION,
		OTHER_QUESTION,
	]);
	return queryClient;
}

function notFound(code: string | null): ApiError {
	return new ApiError({ status: 404, code });
}

describe("forgetGoneResource.ts", () => {
	describe("gone resources", () => {
		it("SHOULD remove the theme and its questions WHEN the theme is gone", () => {
			const queryClient = setup();

			forgetGoneResource(
				queryClient,
				notFound(TunnelErrorCodeEnum.THEME_NOT_FOUND),
				{ themeId: 7, questionId: 3 },
			);

			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeList()),
			).toStrictEqual([]);
			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeQuestions(7)),
			).toBeUndefined();
		});

		it("SHOULD remove only the question WHEN the question is gone", () => {
			const queryClient = setup();

			forgetGoneResource(
				queryClient,
				notFound(TunnelErrorCodeEnum.QUESTION_NOT_FOUND),
				{ themeId: 7, questionId: 3 },
			);

			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeQuestions(7)),
			).toStrictEqual([OTHER_QUESTION]);
			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeList()),
			).toStrictEqual([THEME]);
		});
	});

	describe("other errors", () => {
		it("SHOULD change nothing WHEN the error is not a known 404", () => {
			const queryClient = setup();

			forgetGoneResource(queryClient, notFound(null), { themeId: 7 });

			expect(
				queryClient.getQueryData(tunnelQueryKeys.themeQuestions(7)),
			).toStrictEqual([QUESTION, OTHER_QUESTION]);
		});
	});
});
