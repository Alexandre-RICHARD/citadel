import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

function drawUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/draw`;
}

describe("drawGame", () => {
	describe("200 OK", () => {
		it("SHOULD draw a balanced, ordered set and keep the rest in reserve WHEN the theme has more questions than the maximum", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, {
				difficulties: [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4],
				draw: false,
			});
			await host.agent.put(`${ApiPrefixEnum.TUNNEL}/games/${gameId}`).send({
				name: "Nouvel an",
				timerEnabled: true,
				maxQuestionsPerTheme: 6,
				excludeUsedQuestions: true,
				isTest: false,
				firstTierPercent: 60,
			});

			// Act
			const response = await host.agent.post(drawUrl(gameId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			const [theme] = (response.body as HostGameDto).themes;
			expect(theme?.questions.map(({ difficulty }) => difficulty)).toEqual([
				1, 1, 2, 2, 3, 4,
			]);
			expect(theme?.reserveCount).toBe(6);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN every question of a theme is used by another game and the exclusion is on", async () => {
			// Arrange
			const { gameId: firstGameId } = await prepareTunnelGame(host, {
				difficulties: [1, 2],
			});
			const first = (
				await host.agent.get(`${ApiPrefixEnum.TUNNEL}/games/${firstGameId}`)
			).body as HostGameDto;
			const { gameId } = await prepareTunnelGame(host, { draw: false });
			await host.agent
				.put(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/themes`)
				.send({ themeIds: [first.themes[0]?.sourceThemeId] });

			// Act
			const response = await host.agent.post(drawUrl(gameId));

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.NO_QUESTION_TO_DRAW,
				`Theme « ${first.themes[0]?.name} » has no question to draw`,
			);
		});

		it("SHOULD refuse WHEN no theme is selected", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { draw: false });
			await host.agent
				.put(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/themes`)
				.send({ themeIds: [] });

			// Act
			const response = await host.agent.post(drawUrl(gameId));

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.NO_THEME_SELECTED,
				`Game ${gameId} has no theme to draw from`,
			);
		});
	});
});
