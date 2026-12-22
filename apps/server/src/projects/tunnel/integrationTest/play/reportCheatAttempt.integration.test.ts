import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildUniqueIp } from "../../../../testUtils/integration/buildUniqueIp.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

describe("reportCheatAttempt", () => {
	describe("204 No Content", () => {
		it("SHOULD count the attempt for the host WHEN a player opens a forbidden page", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await request(app)
				.post(`${ApiPrefixEnum.TUNNEL}/play/${game.code}/cheat-attempts`)
				.set("X-Real-IP", buildUniqueIp());

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			const hostGame = (
				await host.agent.get(`${ApiPrefixEnum.TUNNEL}/games/${gameId}`)
			).body as HostGameDto;
			expect(hostGame.cheatAttemptCount).toBe(1);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the code matches no game", async () => {
			// Act
			const response = await request(app)
				.post(`${ApiPrefixEnum.TUNNEL}/play/ZZZZZZZZ/cheat-attempts`)
				.set("X-Real-IP", buildUniqueIp());

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				"No such game",
			);
		});
	});
});
