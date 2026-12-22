import type { GameSummaryDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSummaryDto.type.ts";
import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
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

function duplicateUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/duplicate`;
}

describe("duplicateGame", () => {
	describe("201 Created", () => {
		it("SHOULD copy the settings, themes and teams into a new draft without draw WHEN a started game is duplicated", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, {
				start: true,
				teamCount: 3,
			});

			// Act
			const response = await host.agent.post(duplicateUrl(gameId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			const summary = response.body as GameSummaryDto;
			expect(summary).toMatchObject({
				name: "Nouvel an (copie)",
				status: GameStatusEnum.DRAFT,
				themeCount: 1,
				teamCount: 3,
			});
			expect(summary.id).not.toBe(gameId);
			expect(summary.code).not.toBe(game.code);

			const copy = (
				await host.agent.get(`${ApiPrefixEnum.TUNNEL}/games/${summary.id}`)
			).body as HostGameDto;
			expect(copy.drawnAt).toBeNull();
			expect(copy.name).toBe("Nouvel an (copie)");
			expect(copy.settings).toEqual(game.settings);
			expect(copy.themes.map(({ name }) => name)).toEqual(
				game.themes.map(({ name }) => name),
			);
			expect(copy.themes[0]?.questions).toEqual([]);
			expect(
				copy.teams.map(({ name, color, members }) => ({
					name,
					color,
					members,
				})),
			).toEqual(
				game.teams.map(({ name, color, members }) => ({
					name,
					color,
					members,
				})),
			);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the game belongs to another account", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);
			const stranger = await openSignedInAgent();

			// Act
			const response = await stranger.agent.post(duplicateUrl(gameId));

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
		});
	});
});
