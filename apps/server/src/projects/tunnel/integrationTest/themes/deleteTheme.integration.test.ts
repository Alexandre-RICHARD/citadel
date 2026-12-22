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
import { expectInternalServerError } from "../../../../testUtils/integration/expectInternalServerError.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";
import { NON_EXISTENT_ID } from "../../../../testUtils/integration/nonExistentId.ts";
import { simulatedDatabaseFailure } from "../../../../testUtils/integration/simulatedDatabaseFailure.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { selectTunnelRows } from "../../../../testUtils/integration/tunnel/selectTunnelRows.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function deleteThemeUrl(id: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/themes/${id}`;
}

describe("deleteTheme", () => {
	describe("204 No Content", () => {
		it("SHOULD delete the theme and its questions, and keep its copies in the games", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const questionId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});
			const gameId = await insertTunnelRows.game({ userId: player.userId });
			const gameThemeId = await insertTunnelRows.gameTheme({
				gameId,
				sourceThemeId: themeId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId,
				sourceQuestionId: questionId,
				position: 1,
			});

			// Act
			const response = await player.agent.delete(deleteThemeUrl(themeId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			expect(await selectTunnelRows.theme(themeId)).toBeNull();
			expect(await selectTunnelRows.question(questionId)).toBeNull();
			expect(await selectTunnelRows.gameTheme(gameThemeId)).toMatchObject({
				sourceThemeId: null,
				name: "Cinéma",
			});
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("ID"))(
			"SHOULD reject the request WHEN the id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent.delete(deleteThemeUrl(pathValue));

				// Assert
				expectValidationError(response, [{ path: ["id"], ...issue }]);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse, deleting nothing, WHEN the theme is public", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});
			const questionId = await insertTunnelRows.question({
				userId: player.userId,
				themeId,
			});

			// Act
			const response = await player.agent.delete(deleteThemeUrl(themeId));

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
			expect(await selectTunnelRows.theme(themeId)).not.toBeNull();
			expect(await selectTunnelRows.question(questionId)).not.toBeNull();
		});

		it("SHOULD refuse WHEN the theme belongs to another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});

			// Act
			const response = await player.agent.delete(deleteThemeUrl(themeId));

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
			expect(await selectTunnelRows.theme(themeId)).not.toBeNull();
		});

		it("SHOULD refuse WHEN the theme does not exist", async () => {
			// Act
			const response = await player.agent.delete(
				deleteThemeUrl(NON_EXISTENT_ID),
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${NON_EXISTENT_ID}`,
			);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app).delete(deleteThemeUrl(1));

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the deletion fails", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelTheme, "destroy").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent.delete(deleteThemeUrl(themeId));

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[DELETE ${deleteThemeUrl(themeId)}] Failed to delete theme`,
			});
			expect(await selectTunnelRows.theme(themeId)).not.toBeNull();
		});
	});
});
