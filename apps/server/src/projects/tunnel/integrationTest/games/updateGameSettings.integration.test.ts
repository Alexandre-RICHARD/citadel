import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

const SETTINGS = {
	name: "Réveillon",
	timerEnabled: false,
	maxQuestionsPerTheme: 10,
	excludeUsedQuestions: true,
	isTest: true,
	firstTierPercent: 65,
};

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

function settingsUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}`;
}

describe("updateGameSettings", () => {
	describe("200 OK", () => {
		it("SHOULD save the options and keep the draw WHEN neither the maximum nor the exclusion changes", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);

			// Act
			const response = await host.agent.put(settingsUrl(gameId)).send(SETTINGS);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				name: "Réveillon",
				settings: { timerEnabled: false, isTest: true, firstTierPercent: 65 },
			});
			expect(
				(response.body as { drawnAt: string | null }).drawnAt,
			).not.toBeNull();
		});

		it("SHOULD clear the draw WHEN the maximum number of questions changes", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);

			// Act
			const response = await host.agent
				.put(settingsUrl(gameId))
				.send({ ...SETTINGS, maxQuestionsPerTheme: 2 });

			// Assert
			expect(response.body).toMatchObject({
				drawnAt: null,
				themes: [{ questions: [] }],
			});
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN the game has started", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent.put(settingsUrl(gameId)).send(SETTINGS);

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.GAME_NOT_DRAFT,
				`Game ${gameId} is running, not a draft`,
			);
		});
	});
});
