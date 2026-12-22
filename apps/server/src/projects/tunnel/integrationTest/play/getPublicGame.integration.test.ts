import { PassThrough } from "node:stream";

import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeErrorEnum } from "@citadel/specs/src/specUtils/httpStatutCodeError.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import type { Response } from "express";
import { QueryTypes } from "sequelize";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { sequelize } from "../../../../configuration/sequelize.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildUniqueIp } from "../../../../testUtils/integration/buildUniqueIp.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";
import { gameBroadcaster } from "../../live/gameBroadcaster.ts";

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

	describe("429 Too Many Requests", () => {
		it("SHOULD block even the right code WHEN the device has tried 15 wrong codes", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(host);
			const ip = buildUniqueIp();
			const device = `device-${buildUniqueWord()}`;
			for (let attempt = 0; attempt < 15; attempt += 1)
				// eslint-disable-next-line no-await-in-loop -- les erreurs se comptent une à une, dans l'ordre
				await request(app)
					.get(`${ApiPrefixEnum.TUNNEL}/play/ZZZZZZZZ`)
					.set("X-Real-IP", ip)
					.set("X-Tunnel-Device", device);

			// Act
			const response = await request(app)
				.get(`${ApiPrefixEnum.TUNNEL}/play/${game.code}`)
				.set("X-Real-IP", ip)
				.set("X-Tunnel-Device", device);

			// Assert
			expect(response.status).toBe(HttpStatutCodeErrorEnum.TOO_MANY_REQUESTS);
			expect(response.body).toMatchObject({
				code: TunnelErrorCodeEnum.JOIN_BLOCKED,
			});
			expect(response.headers["retry-after"]).toBe("300");
		});

		it("SHOULD let the device in WHEN it had joined the game before being blocked", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(host);
			const ip = buildUniqueIp();
			const device = `device-${buildUniqueWord()}`;
			function open() {
				return request(app)
					.get(`${ApiPrefixEnum.TUNNEL}/play/${game.code}`)
					.set("X-Real-IP", ip)
					.set("X-Tunnel-Device", device);
			}
			await open();
			for (let attempt = 0; attempt < 15; attempt += 1)
				// eslint-disable-next-line no-await-in-loop -- les erreurs se comptent une à une, dans l'ordre
				await request(app)
					.get(`${ApiPrefixEnum.TUNNEL}/play/ZZZZZZZZ`)
					.set("X-Real-IP", ip)
					.set("X-Tunnel-Device", device);

			// Act
			const response = await open();

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
		});
	});

	describe("503 Service Unavailable", () => {
		it("SHOULD say the room is full WHEN 20 devices already watch the game", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host);
			const unsubscribes = Array.from({ length: 20 }, (_, index) =>
				gameBroadcaster.subscribe(
					gameId,
					"player",
					`device:screen-${index}`,
					new PassThrough() as unknown as Response,
				),
			);

			// Act
			const response = await request(app)
				.get(`${ApiPrefixEnum.TUNNEL}/play/${game.code}`)
				.set("X-Real-IP", buildUniqueIp());

			// Assert
			for (const unsubscribe of unsubscribes) unsubscribe();
			expect(response.status).toBe(HttpStatutCodeErrorEnum.SERVICE_UNAVAILABLE);
			expect(response.body).toMatchObject({
				code: TunnelErrorCodeEnum.ROOM_FULL,
			});
		});
	});
});
