import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { beforeAll, describe, expect, it } from "vitest";

import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

function themesUrl(gameId: number): string {
	return `${ApiPrefixEnum.TUNNEL}/games/${gameId}/themes`;
}

describe("setGameThemes", () => {
	describe("200 OK", () => {
		it("SHOULD copy the themes in the given order and clear the draw WHEN they are visible", async () => {
			// Arrange
			const { gameId, themeId } = await prepareTunnelGame(host);
			const publicName = buildUniqueWord();
			const publicThemeId = await insertTunnelRows.theme({
				userId: null,
				name: publicName,
			});

			// Act
			const response = await host.agent
				.put(themesUrl(gameId))
				.send({ themeIds: [publicThemeId, themeId] });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				drawnAt: null,
				themes: [
					{ sourceThemeId: publicThemeId, name: publicName, questions: [] },
					{ sourceThemeId: themeId, availableCount: 3, questions: [] },
				],
			});
		});

		it("SHOULD set the themes of every game WHEN several hosts set theirs at the same time", async () => {
			// Arrange
			const games = await Promise.all(
				Array.from({ length: 6 }, async () => {
					const otherHost = await openSignedInAgent();
					return { otherHost, ...(await prepareTunnelGame(otherHost)) };
				}),
			);

			// Act
			const responses = await Promise.all(
				games.map(({ otherHost, gameId, themeId }) =>
					otherHost.agent.put(themesUrl(gameId)).send({ themeIds: [themeId] }),
				),
			);

			// Assert
			expect(responses.map(({ status }) => status)).toStrictEqual(
				games.map(() => HttpStatutCodeSuccessEnum.SUCCESS),
			);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN a theme is private to another account", async () => {
			// Arrange
			const { gameId } = await prepareTunnelGame(host);
			const { themeId: foreignThemeId } = await prepareTunnelGame(
				await openSignedInAgent(),
			);

			// Act
			const response = await host.agent
				.put(themesUrl(gameId))
				.send({ themeIds: [foreignThemeId] });

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${foreignThemeId}`,
			);
		});
	});
});
