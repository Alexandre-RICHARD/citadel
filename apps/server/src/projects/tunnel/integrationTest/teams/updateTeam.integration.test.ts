import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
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

describe("updateTeam", () => {
	describe("200 OK", () => {
		it("SHOULD rename the team and replace its members WHEN the fields are free", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(host, { teamCount: 2 });
			const teamId = game.teams[0]?.id ?? 0;

			// Act
			const response = await host.agent
				.put(`${ApiPrefixEnum.TUNNEL}/teams/${teamId}`)
				.send({
					name: "Les Rouges",
					color: TunnelColorEnum.PINK,
					members: ["Chloé"],
				});

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				teams: [
					{
						id: teamId,
						name: "Les Rouges",
						color: TunnelColorEnum.PINK,
						members: ["Chloé"],
					},
					{},
				],
			});
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the team belongs to another account's game", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(await openSignedInAgent());
			const teamId = game.teams[0]?.id ?? 0;

			// Act
			const response = await host.agent
				.put(`${ApiPrefixEnum.TUNNEL}/teams/${teamId}`)
				.send({ name: "Volée", color: TunnelColorEnum.PINK, members: [] });

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.TEAM_NOT_FOUND,
				`No team with id : ${teamId}`,
			);
		});
	});
});
