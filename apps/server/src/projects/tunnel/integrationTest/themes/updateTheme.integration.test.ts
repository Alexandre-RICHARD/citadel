import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildInvalidPathIdCases } from "../../../../testUtils/integration/buildInvalidPathIdCases.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectAuthenticationRequired } from "../../../../testUtils/integration/expectAuthenticationRequired.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { expectInternalServerError } from "../../../../testUtils/integration/expectInternalServerError.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";
import { NON_EXISTENT_ID } from "../../../../testUtils/integration/nonExistentId.ts";
import { simulatedDatabaseFailure } from "../../../../testUtils/integration/simulatedDatabaseFailure.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { INVALID_THEME_FIELDS_CASES } from "../../../../testUtils/integration/tunnel/invalidThemeFieldsCases.ts";
import { selectTunnelRows } from "../../../../testUtils/integration/tunnel/selectTunnelRows.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";

const VALID_BODY = {
	name: "Musique",
	icon: "🎵",
	color: TunnelColorEnum.VIOLET,
};

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function updateThemeUrl(id: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/themes/${id}`;
}

describe("updateTheme", () => {
	describe("200 OK", () => {
		it("SHOULD change the name, icon and color and return the theme with its counts", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: `Cinema ${buildUniqueWord()}`,
			});
			await insertTunnelRows.question({ userId: player.userId, themeId });
			const name = `Cinéma ${buildUniqueWord()}`;

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send({ name, icon: "🍿", color: TunnelColorEnum.ORANGE });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toStrictEqual({
				id: themeId,
				name,
				icon: "🍿",
				color: TunnelColorEnum.ORANGE,
				isPublic: false,
				questionCountByDifficulty: [1, 0, 0, 0],
				usedQuestionCount: 0,
			});
			expect(await selectTunnelRows.theme(themeId)).toMatchObject({
				name,
				icon: "🍿",
				color: TunnelColorEnum.ORANGE,
			});
		});

		it("SHOULD accept keeping the same name, with another case", async () => {
			// Arrange
			const word = buildUniqueWord();
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: `sport ${word}`,
			});

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send({ ...VALID_BODY, name: `Sport ${word}` });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect((await selectTunnelRows.theme(themeId))?.name).toBe(
				`Sport ${word}`,
			);
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("ID"))(
			"SHOULD reject the request WHEN the id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent
					.put(updateThemeUrl(pathValue))
					.send(VALID_BODY);

				// Assert
				expectValidationError(response, [{ path: ["id"], ...issue }]);
			},
		);

		it.each(INVALID_THEME_FIELDS_CASES)(
			"SHOULD reject the request without changing anything WHEN $reason",
			async ({ body, issue }) => {
				// Arrange
				const themeId = await insertTunnelRows.theme({
					userId: player.userId,
					name: buildUniqueWord(),
				});
				const themeRowBefore = await selectTunnelRows.theme(themeId);

				// Act
				const response = await player.agent
					.put(updateThemeUrl(themeId))
					.send(body);

				// Assert
				expectValidationError(response, [issue]);
				expect(await selectTunnelRows.theme(themeId)).toStrictEqual(
					themeRowBefore,
				);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse, changing nothing, WHEN the theme is public", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});
			const themeRowBefore = await selectTunnelRows.theme(themeId);

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send(VALID_BODY);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
			expect(await selectTunnelRows.theme(themeId)).toStrictEqual(
				themeRowBefore,
			);
		});

		it("SHOULD refuse WHEN the theme belongs to another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send(VALID_BODY);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
			expect((await selectTunnelRows.theme(themeId))?.name).toBe("Musique");
		});

		it("SHOULD refuse WHEN the theme does not exist", async () => {
			// Act
			const response = await player.agent
				.put(updateThemeUrl(NON_EXISTENT_ID))
				.send(VALID_BODY);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${NON_EXISTENT_ID}`,
			);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse the name of another theme of the account", async () => {
			// Arrange
			const word = buildUniqueWord();
			await insertTunnelRows.theme({
				userId: player.userId,
				name: `Jeux ${word}`,
			});
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: `Séries ${word}`,
			});

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send({ ...VALID_BODY, name: `Jeux ${word}` });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.THEME_NAME_TAKEN,
				`A theme named Jeux ${word} already exists`,
			);
			expect((await selectTunnelRows.theme(themeId))?.name).toBe(
				`Séries ${word}`,
			);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app)
				.put(updateThemeUrl(1))
				.send(VALID_BODY);

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the update fails", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelTheme.prototype, "update").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent
				.put(updateThemeUrl(themeId))
				.send(VALID_BODY);

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[PUT ${updateThemeUrl(themeId)}] Failed to update theme`,
			});
		});
	});
});
