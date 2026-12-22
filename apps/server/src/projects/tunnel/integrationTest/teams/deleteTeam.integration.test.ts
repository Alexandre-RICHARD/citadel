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

describe("deleteTeam", () => {
	describe("200 OK", () => {
		it("SHOULD move the following teams up one place WHEN a team is deleted", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(host, { teamCount: 3 });
			const [first, second, third] = game.teams.map(({ id }) => id);

			// Act
			const response = await host.agent.delete(
				`${ApiPrefixEnum.TUNNEL}/teams/${first}`,
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(
				(response.body as HostGameDto).teams.map(({ id, playOrder }) => [
					id,
					playOrder,
				]),
			).toEqual([
				[second, 1],
				[third, 2],
			]);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN the game has started", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent.delete(
				`${ApiPrefixEnum.TUNNEL}/teams/${game.teams[0]?.id}`,
			);

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.GAME_NOT_DRAFT,
				`Game ${gameId} is running, not a draft`,
			);
		});
	});
});
