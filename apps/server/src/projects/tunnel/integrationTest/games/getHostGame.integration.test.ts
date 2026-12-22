import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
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

describe("getHostGame", () => {
	describe("200 OK", () => {
		it("SHOULD give the host every question with its answer WHEN the game is drawn", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, {
				difficulties: [2, 1],
			});

			// Act
			const response = await host.agent.get(
				`${ApiPrefixEnum.TUNNEL}/games/${gameId}`,
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				id: gameId,
				status: GameStatusEnum.DRAFT,
				play: null,
				lastSeq: 0,
				scene: SceneEnum.LOBBY,
				themes: [
					{
						questions: [
							{ position: 1, difficulty: 1, points: 1, answer: "Réponse 2" },
							{ position: 2, difficulty: 2, points: 2, answer: "Réponse 1" },
						],
					},
				],
			});
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD answer as if the game did not exist WHEN it belongs to another account", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(await openSignedInAgent());

			// Act
			const response = await host.agent.get(
				`${ApiPrefixEnum.TUNNEL}/games/${gameId}`,
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
		});
	});
});
