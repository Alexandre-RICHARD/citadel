import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { QueryTypes } from "sequelize";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { sequelize } from "../../../../configuration/sequelize.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

describe("getPublicGame", () => {
	describe("200 OK", () => {
		it("SHOULD show the shown statement without any answer WHEN a guest opens the game with its code in lowercase", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });
			await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({
					lastSeq: game.lastSeq,
					action: {
						type: GameActionEnum.CHOOSE_THEME,
						gameThemeId: game.themes[0]?.id,
					},
				});
			await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({
					lastSeq: game.lastSeq + 1,
					action: { type: GameActionEnum.SHOW_QUESTION },
				});

			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/play/${game.code.toLowerCase()}`,
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				code: game.code,
				scene: { type: SceneEnum.QUESTION, statement: "Énoncé 1" },
			});
			expect(JSON.stringify(response.body)).not.toContain("Réponse");
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the game is closed", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host);
			await sequelize.query(
				"UPDATE tunnel_game SET status = 'closed' WHERE id = :gameId",
				{
					type: QueryTypes.UPDATE,
					replacements: { gameId },
				},
			);

			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/play/${game.code}`,
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				"No such game",
			);
		});
	});
});
