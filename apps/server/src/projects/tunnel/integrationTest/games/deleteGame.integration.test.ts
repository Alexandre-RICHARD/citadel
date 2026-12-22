import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";
import { selectTunnelRows } from "../../../../testUtils/integration/tunnel/selectTunnelRows.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

describe("deleteGame", () => {
	describe("204 No Content", () => {
		it("SHOULD delete the game and its copies WHEN it belongs to the account", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent.delete(
				`${ApiPrefixEnum.TUNNEL}/games/${gameId}`,
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			expect(
				await selectTunnelRows.gameTheme(game.themes[0]?.id ?? 0),
			).toBeNull();
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD keep the game WHEN it belongs to another account", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(
				await openSignedInAgent(),
			);

			// Act
			const response = await host.agent.delete(
				`${ApiPrefixEnum.TUNNEL}/games/${gameId}`,
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
			expect(
				await selectTunnelRows.gameTheme(game.themes[0]?.id ?? 0),
			).not.toBeNull();
		});
	});
});
