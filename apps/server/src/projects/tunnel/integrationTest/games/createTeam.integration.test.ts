import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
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

function teamsUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/teams`;
}

describe("createTeam", () => {
	describe("201 Created", () => {
		it("SHOULD add the team last in the play order WHEN its name and color are free", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 2 });

			// Act
			const response = await host.agent.post(teamsUrl(gameId)).send({
				name: "Les Lumières",
				color: TunnelColorEnum.GOLD,
				members: ["Alice", "Bob"],
			});

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			expect(response.body).toMatchObject({
				teams: [
					{ playOrder: 1 },
					{ playOrder: 2 },
					{
						name: "Les Lumières",
						color: TunnelColorEnum.GOLD,
						playOrder: 3,
						members: ["Alice", "Bob"],
						score: 0,
					},
				],
			});
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN another team has the same name, whatever the case and accents", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 1 });

			// Act
			const response = await host.agent
				.post(teamsUrl(gameId))
				.send({ name: "EQUIPE 1", color: TunnelColorEnum.GOLD, members: [] });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.TEAM_NAME_TAKEN,
				"A team is already named « EQUIPE 1 »",
			);
		});

		it("SHOULD refuse WHEN another team has the same color", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 1 });

			// Act
			const response = await host.agent
				.post(teamsUrl(gameId))
				.send({ name: "Les Autres", color: TunnelColorEnum.RED, members: [] });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.TEAM_COLOR_TAKEN,
				"A team already has the color red",
			);
		});

		it("SHOULD refuse WHEN the game already has ten teams", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 10 });

			// Act
			const response = await host.agent
				.post(teamsUrl(gameId))
				.send({ name: "La Onzième", color: TunnelColorEnum.RED, members: [] });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.TEAM_LIMIT_REACHED,
				"A game has at most 10 teams",
			);
		});
	});
});
