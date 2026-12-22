import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

const URL = `${ApiPrefixEnum.TUNNEL}/games`;

describe("getMyGames", () => {
	describe("200 OK", () => {
		it("SHOULD list the account's games, newest first, with their counts WHEN it has some", async () => {
			// Arrange
			const host = await openSignedInAgent();
			const older = await prepareTunnelGame(host, { teamCount: 2 });
			const newer = await prepareTunnelGame(host, { teamCount: 3 });

			// Act
			const response = await host.agent.get(URL);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject([
				{ id: newer.gameId, themeCount: 1, teamCount: 3 },
				{ id: older.gameId, themeCount: 1, teamCount: 2 },
			]);
		});

		it("SHOULD give the recap token only WHEN the result is locked", async () => {
			// Arrange
			const host = await openSignedInAgent();
			const draft = await prepareTunnelGame(host);
			const locked = await prepareTunnelGame(host, { start: true });
			for (const type of [
				GameActionEnum.FINISH_GAME,
				GameActionEnum.LOCK_RESULT,
			]) {
				// eslint-disable-next-line no-await-in-loop -- chaque action suit la précédente dans le journal
				const current = (await host.agent.get(`${URL}/${locked.gameId}`))
					.body as HostGameDto;
				// eslint-disable-next-line no-await-in-loop -- même raison
				await host.agent
					.post(`${URL}/${locked.gameId}/actions`)
					.send({ lastSeq: current.lastSeq, action: { type } });
			}

			// Act
			const response = await host.agent.get(URL);

			// Assert
			expect(response.body).toMatchObject([
				{ id: locked.gameId, recapToken: locked.game.recapToken },
				{ id: draft.gameId, recapToken: null },
			]);
		});
	});

	describe("204 No Content", () => {
		it("SHOULD answer with no content WHEN the account has no game", async () => {
			// Arrange
			const host = await openSignedInAgent();

			// Act
			const response = await host.agent.get(URL);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
		});
	});
});
