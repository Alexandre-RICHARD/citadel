import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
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

function startUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/start`;
}

describe("startGame", () => {
	describe("200 OK", () => {
		it("SHOULD start the game with the first team choosing a theme WHEN it is drawn and has two teams", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { teamCount: 2 });

			// Act
			const response = await host.agent.post(startUrl(gameId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				status: GameStatusEnum.RUNNING,
				scene: SceneEnum.BOARD,
				play: {
					phase: TurnPhaseEnum.CHOOSING_THEME,
					activeTeamId: game.teams[0]?.id,
					turnNumber: 1,
				},
			});
		});

		it("SHOULD show the board on the TV WHEN the rules were shown during the preparation", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 2 });
			await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({
					lastSeq: 0,
					action: { type: GameActionEnum.SHOW_SCENE, scene: SceneEnum.RULES },
				});

			// Act
			const response = await host.agent.post(startUrl(gameId));

			// Assert
			expect(response.body).toMatchObject({
				scene: SceneEnum.BOARD,
				lastSeq: 2,
			});
		});
	});

	describe("409 Conflict", () => {
		it.each([
			{ reason: "the questions are not drawn", draw: false, teamCount: 2 },
			{ reason: "it has a single team", draw: true, teamCount: 1 },
		])("SHOULD refuse WHEN $reason", async ({ draw, teamCount }) => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { draw, teamCount });

			// Act
			const response = await host.agent.post(startUrl(gameId));

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.GAME_NOT_READY,
				`Game ${gameId} needs a draw and at least 2 teams`,
			);
		});
	});
});
