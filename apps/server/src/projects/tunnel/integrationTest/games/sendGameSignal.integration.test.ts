import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum.ts";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

function signalUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/signal`;
}

describe("sendGameSignal", () => {
	describe("204 No Content", () => {
		it("SHOULD relay without recording anything WHEN the host touches a button", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent.post(signalUrl(gameId)).send({
				type: GameSignalEnum.INTENT,
				intent: HostIntentEnum.JUDGE_CORRECT,
			});

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			const after = await host.agent.get(
				`${ApiPrefixEnum.TUNNEL}/games/${gameId}`,
			);
			expect(after.body).toMatchObject({ lastSeq: game.lastSeq });
		});
	});

	describe("Presentation of the teams", () => {
		it.each([{ teamId: 1 }, { teamId: null }])(
			"SHOULD relay the step WHEN the presented team is $teamId",
			async ({ teamId }) => {
				// Arrange
				const { gameId } = await prepareTunnelGame(host);

				// Act
				const response = await host.agent
					.post(signalUrl(gameId))
					.send({ type: GameSignalEnum.TEAM_PRESENTATION, teamId });

				// Assert
				expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			},
		);
	});

	describe("Slideshow of the stats", () => {
		it("SHOULD relay the slide WHEN the host moves on", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);

			// Act
			const response = await host.agent
				.post(signalUrl(gameId))
				.send({ type: GameSignalEnum.STATS, slideIndex: 3 });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
		});
	});

	describe("400 Bad Request", () => {
		it("SHOULD refuse WHEN the intent is not in the list", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);

			// Act
			const response = await host.agent
				.post(signalUrl(gameId))
				.send({ type: GameSignalEnum.INTENT, intent: "<script>" });

			// Assert
			expect(response.status).toBe(400);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the game belongs to another account", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);
			const stranger = await openSignedInAgent();

			// Act
			const response = await stranger.agent
				.post(signalUrl(gameId))
				.send({ type: GameSignalEnum.CLEAR });

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
		});
	});
});
