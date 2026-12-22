import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type.ts";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectAuthenticationRequired } from "../../../../testUtils/integration/expectAuthenticationRequired.ts";
import { expectInternalServerError } from "../../../../testUtils/integration/expectInternalServerError.ts";
import { failRawQueryOnce } from "../../../../testUtils/integration/failRawQueryOnce.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";

const GET_ALL_THEMES_URL = `${ApiPrefixEnum.TUNNEL}/themes`;

// La base de test n'est jamais vidée : les thèmes publics des autres tests sont là aussi, on ne lit que les siens.
// Sans aucun thème visible, la réponse est un 204 sans corps
function findTheme(body: unknown, themeId: number): ThemeDto | undefined {
	if (!Array.isArray(body)) return undefined;
	return (body as ThemeDto[]).find((theme) => theme.id === themeId);
}

describe("getAllThemes", () => {
	describe("200 OK", () => {
		it("SHOULD return the account themes and the public themes, with the counts of its own questions only", async () => {
			// Arrange
			const player = await openSignedInAgent();
			const other = await openSignedInAgent();
			const word = buildUniqueWord();
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: `Cinéma ${word}`,
				icon: "🎬",
				color: TunnelColorEnum.RED,
			});
			const publicThemeId = await insertTunnelRows.theme({
				userId: null,
				name: `Géographie ${word}`,
				icon: "🌍",
				color: TunnelColorEnum.GREEN,
			});
			await insertTunnelRows.question({ userId: player.userId, themeId });
			await insertTunnelRows.question({
				userId: player.userId,
				themeId,
				difficulty: DifficultyEnum.EXTREME,
			});
			await insertTunnelRows.question({
				userId: player.userId,
				themeId: publicThemeId,
				difficulty: DifficultyEnum.HARD,
			});
			await insertTunnelRows.question({
				userId: other.userId,
				themeId: publicThemeId,
			});

			// Act
			const response = await player.agent.get(GET_ALL_THEMES_URL);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(findTheme(response.body, themeId)).toStrictEqual({
				id: themeId,
				name: `Cinéma ${word}`,
				icon: "🎬",
				color: TunnelColorEnum.RED,
				isPublic: false,
				questionCountByDifficulty: [1, 0, 0, 1],
				usedQuestionCount: 0,
			});
			expect(findTheme(response.body, publicThemeId)).toStrictEqual({
				id: publicThemeId,
				name: `Géographie ${word}`,
				icon: "🌍",
				color: TunnelColorEnum.GREEN,
				isPublic: true,
				questionCountByDifficulty: [0, 0, 1, 0],
				usedQuestionCount: 0,
			});
		});

		it("SHOULD not return the private themes of another account", async () => {
			// Arrange
			const player = await openSignedInAgent();
			const other = await openSignedInAgent();
			const otherThemeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});

			// Act
			const response = await player.agent.get(GET_ALL_THEMES_URL);

			// Assert
			expect(findTheme(response.body, otherThemeId)).toBeUndefined();
		});

		it("SHOULD count as used only the questions drawn in a game that is not a test, outside the reserve", async () => {
			// Arrange
			const player = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: "Sport",
			});
			const drawnId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});
			const inTestGameId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});
			const inReserveId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});
			await insertTunnelRows.question({ userId: player.userId, themeId });
			const gameId = await insertTunnelRows.game({ userId: player.userId });
			const gameThemeId = await insertTunnelRows.gameTheme({
				gameId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId,
				sourceQuestionId: drawnId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId,
				sourceQuestionId: inReserveId,
				position: null,
			});
			const testGameId = await insertTunnelRows.game({
				userId: player.userId,
				isTest: true,
			});
			const testGameThemeId = await insertTunnelRows.gameTheme({
				gameId: testGameId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId: testGameThemeId,
				sourceQuestionId: inTestGameId,
				position: 1,
			});

			// Act
			const response = await player.agent.get(GET_ALL_THEMES_URL);

			// Assert
			expect(findTheme(response.body, themeId)).toMatchObject({
				questionCountByDifficulty: [4, 0, 0, 0],
				usedQuestionCount: 1,
			});
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app).get(GET_ALL_THEMES_URL);

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN reading the themes fails", async () => {
			// Arrange
			const player = await openSignedInAgent();
			const errorLogWatcher = await watchErrorLogs();
			failRawQueryOnce("FROM tunnel_theme t");

			// Act
			const response = await player.agent.get(GET_ALL_THEMES_URL);

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[GET ${GET_ALL_THEMES_URL}] Failed to fetch themes`,
			});
		});
	});
});
