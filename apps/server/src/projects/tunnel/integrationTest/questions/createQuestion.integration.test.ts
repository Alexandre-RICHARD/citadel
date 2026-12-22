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
import { INVALID_QUESTION_FIELDS_CASES } from "../../../../testUtils/integration/tunnel/invalidQuestionFieldsCases.ts";
import { selectTunnelRows } from "../../../../testUtils/integration/tunnel/selectTunnelRows.ts";
import { VALID_QUESTION_FIELDS } from "../../../../testUtils/integration/tunnel/validQuestionFields.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";
import { TunnelQuestion } from "../../models/TunnelQuestion.ts";

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function createQuestionUrl(themeId: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/themes/${themeId}/questions`;
}

describe("createQuestion", () => {
	describe("201 Created", () => {
		it("SHOULD create a question of the account in its theme and return it, not used", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent
				.post(createQuestionUrl(themeId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			const questionId = (response.body as { id: number }).id;
			expect(response.body).toStrictEqual({
				id: questionId,
				themeId,
				...VALID_QUESTION_FIELDS,
				isUsed: false,
				createdAt: expect.any(String) as string,
				updatedAt: expect.any(String) as string,
			});
			expect(await selectTunnelRows.question(questionId)).toMatchObject({
				userId: player.userId,
				themeId,
				...VALID_QUESTION_FIELDS,
			});
		});

		it("SHOULD create it in a public theme, as a question of the account", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent
				.post(createQuestionUrl(themeId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			const questionId = (response.body as { id: number }).id;
			expect((await selectTunnelRows.question(questionId))?.userId).toBe(
				player.userId,
			);
		});

		it("SHOULD store an empty explanation and note as null", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent
				.post(createQuestionUrl(themeId))
				.send({ ...VALID_QUESTION_FIELDS, explanation: " ", hostNote: null });

			// Assert
			expect(response.body).toMatchObject({
				explanation: null,
				hostNote: null,
			});
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("Theme ID"))(
			"SHOULD reject the request WHEN the theme id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent
					.post(createQuestionUrl(pathValue))
					.send(VALID_QUESTION_FIELDS);

				// Assert
				expectValidationError(response, [{ path: ["themeId"], ...issue }]);
			},
		);

		it.each(INVALID_QUESTION_FIELDS_CASES)(
			"SHOULD reject the request WHEN $reason",
			async ({ body, issue }) => {
				// Arrange
				const themeId = await insertTunnelRows.theme({
					userId: player.userId,
					name: buildUniqueWord(),
				});

				// Act
				const response = await player.agent
					.post(createQuestionUrl(themeId))
					.send(body);

				// Assert
				expectValidationError(response, [issue]);
				expect(
					await selectTunnelRows.questionsOfTheme(player.userId, themeId),
				).toStrictEqual([]);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse, creating nothing, WHEN the theme is private to another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});

			// Act
			const response = await player.agent
				.post(createQuestionUrl(themeId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${themeId}`,
			);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toStrictEqual([]);
		});

		it("SHOULD refuse WHEN the theme does not exist", async () => {
			// Act
			const response = await player.agent
				.post(createQuestionUrl(NON_EXISTENT_ID))
				.send(VALID_QUESTION_FIELDS);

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
			const response = await request(app)
				.post(createQuestionUrl(1))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the creation fails", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelQuestion, "bulkCreate").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent
				.post(createQuestionUrl(themeId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[POST ${createQuestionUrl(themeId)}] Failed to create questions`,
			});
		});
	});
});
