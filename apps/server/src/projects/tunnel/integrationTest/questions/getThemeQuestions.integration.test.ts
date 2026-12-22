import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildInvalidPathIdCases } from "../../../../testUtils/integration/buildInvalidPathIdCases.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectAuthenticationRequired } from "../../../../testUtils/integration/expectAuthenticationRequired.ts";
import { expectInternalServerError } from "../../../../testUtils/integration/expectInternalServerError.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";
import { failRawQueryOnce } from "../../../../testUtils/integration/failRawQueryOnce.ts";
import { NON_EXISTENT_ID } from "../../../../testUtils/integration/nonExistentId.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function getThemeQuestionsUrl(themeId: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/themes/${themeId}/questions`;
}

describe("getThemeQuestions", () => {
	describe("200 OK", () => {
		it("SHOULD return the questions of the account, sorted by difficulty then creation, with their used flag", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const createdAt = new Date("2026-12-20T10:00:00.000Z");
			const hardId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
				difficulty: DifficultyEnum.HARD,
				statement: "Difficile",
				answer: "Oui",
				explanation: "**Gras**",
				hostNote: "Note",
				createdAt,
			});
			const easyId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
				difficulty: DifficultyEnum.EASY,
				statement: "Facile",
				answer: "Non",
				createdAt,
			});
			const gameId = await insertTunnelRows.game({ userId: player.userId });
			const gameThemeId = await insertTunnelRows.gameTheme({
				gameId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId,
				sourceQuestionId: hardId,
				position: 1,
			});

			// Act
			const response = await player.agent.get(getThemeQuestionsUrl(themeId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toStrictEqual([
				{
					id: easyId,
					themeId,
					difficulty: DifficultyEnum.EASY,
					statement: "Facile",
					answer: "Non",
					explanation: null,
					hostNote: null,
					isUsed: false,
					createdAt: createdAt.toISOString(),
					updatedAt: createdAt.toISOString(),
				},
				{
					id: hardId,
					themeId,
					difficulty: DifficultyEnum.HARD,
					statement: "Difficile",
					answer: "Oui",
					explanation: "**Gras**",
					hostNote: "Note",
					isUsed: true,
					createdAt: createdAt.toISOString(),
					updatedAt: createdAt.toISOString(),
				},
			]);
		});

		it("SHOULD return only its own questions WHEN the theme is public", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});
			const ownId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});
			await insertTunnelRows.question({ userId: other.userId, themeId });

			// Act
			const response = await player.agent.get(getThemeQuestionsUrl(themeId));

			// Assert
			expect(
				(response.body as { id: number }[]).map((question) => question.id),
			).toStrictEqual([ownId]);
		});
	});

	describe("204 No Content", () => {
		it("SHOULD answer without content WHEN the account has no question in the public theme", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});
			await insertTunnelRows.question({ userId: other.userId, themeId });

			// Act
			const response = await player.agent.get(getThemeQuestionsUrl(themeId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("Theme ID"))(
			"SHOULD reject the request WHEN the theme id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent.get(
					getThemeQuestionsUrl(pathValue),
				);

				// Assert
				expectValidationError(response, [{ path: ["themeId"], ...issue }]);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the theme is private to another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});

			// Act
			const response = await player.agent.get(getThemeQuestionsUrl(themeId));

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
		});

		it("SHOULD refuse WHEN the theme does not exist", async () => {
			// Act
			const response = await player.agent.get(
				getThemeQuestionsUrl(NON_EXISTENT_ID),
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${NON_EXISTENT_ID}`,
			);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app).get(getThemeQuestionsUrl(1));

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN reading the questions fails", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const errorLogWatcher = await watchErrorLogs();
			failRawQueryOnce("FROM tunnel_question q");

			// Act
			const response = await player.agent.get(getThemeQuestionsUrl(themeId));

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[GET ${getThemeQuestionsUrl(themeId)}] Failed to fetch questions`,
			});
		});
	});
});
