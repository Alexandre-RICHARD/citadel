import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

const PLAYERS = ["Ana", "Bob", "Cid", "Dan", "Eve", "Fox", "Gus"];

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

function randomizeUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/teams/random`;
}

describe("randomizeTeams", () => {
	describe("200 OK", () => {
		it("SHOULD replace the teams by balanced random teams WHEN the host gives players and a team count", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { teamCount: 2 });

			// Act
			const response = await host.agent
				.post(randomizeUrl(gameId))
				.send({ players: PLAYERS, teamCount: 3 });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			const { teams } = response.body as HostGameDto;
			expect(teams.map(({ name }) => name)).toEqual([
				"Équipe 1",
				"Équipe 2",
				"Équipe 3",
			]);
			expect(teams.map(({ members }) => members.length).sort()).toEqual([
				2, 2, 3,
			]);
			expect(teams.flatMap(({ members }) => members).sort()).toEqual(
				[...PLAYERS].sort(),
			);
			expect(new Set(teams.map(({ color }) => color)).size).toBe(3);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the game belongs to another account", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);
			const stranger = await openSignedInAgent();

			// Act
			const response = await stranger.agent
				.post(randomizeUrl(gameId))
				.send({ players: PLAYERS, teamCount: 2 });

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse WHEN the game has started", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent
				.post(randomizeUrl(gameId))
				.send({ players: PLAYERS, teamCount: 2 });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.GAME_NOT_DRAFT,
				`Game ${gameId} is running, not a draft`,
			);
		});
	});
});
