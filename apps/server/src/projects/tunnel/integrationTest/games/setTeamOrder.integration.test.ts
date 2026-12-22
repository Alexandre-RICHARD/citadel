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

function orderUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/team-order`;
}

describe("setTeamOrder", () => {
	describe("200 OK", () => {
		it("SHOULD renumber the play order WHEN every team is listed once", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { teamCount: 3 });
			const [first, second, third] = game.teams.map(({ id }) => id);

			// Act
			const response = await host.agent
				.put(orderUrl(gameId))
				.send({ teamIds: [third, first, second] });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(
				(response.body as HostGameDto).teams.map(({ id, playOrder }) => [
					id,
					playOrder,
				]),
			).toEqual([
				[third, 1],
				[first, 2],
				[second, 3],
			]);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN a team is missing from the order", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { teamCount: 3 });

			// Act
			const response = await host.agent
				.put(orderUrl(gameId))
				.send({ teamIds: game.teams.slice(1).map(({ id }) => id) });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.TEAM_ORDER_MISMATCH,
				"The order should list every team of the game exactly once",
			);
		});
	});
});
