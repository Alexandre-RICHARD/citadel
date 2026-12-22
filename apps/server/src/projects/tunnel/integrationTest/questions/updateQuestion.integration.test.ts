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

function updateQuestionUrl(id: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/questions/${id}`;
}

async function insertOwnQuestion(): Promise<{
	themeId: number;
	questionId: number;
}> {
	const themeId = await insertTunnelRows.theme({
		userId: player.userId,
		name: buildUniqueWord(),
	});
	const questionId = await insertTunnelRows.question({
		userId: player.userId,
		themeId,
	});
	return { themeId, questionId };
}

describe("updateQuestion", () => {
	describe("200 OK", () => {
		it("SHOULD replace every field and return the question", async () => {
			// Arrange
			const { themeId, questionId } = await insertOwnQuestion();

			// Act
			const response = await player.agent
				.put(updateQuestionUrl(questionId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				id: questionId,
				themeId,
				...VALID_QUESTION_FIELDS,
				isUsed: false,
			});
			expect(await selectTunnelRows.question(questionId)).toMatchObject(
				VALID_QUESTION_FIELDS,
			);
		});

		it("SHOULD stay editable once used, without touching its copy in the game", async () => {
			// Arrange
			const { questionId } = await insertOwnQuestion();
			const gameId = await insertTunnelRows.game({ userId: player.userId });
			const gameThemeId = await insertTunnelRows.gameTheme({
				gameId,
				position: 1,
			});
			await insertTunnelRows.gameQuestion({
				gameThemeId,
				sourceQuestionId: questionId,
				position: 1,
			});

			// Act
			const response = await player.agent
				.put(updateQuestionUrl(questionId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({ isUsed: true });
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("ID"))(
			"SHOULD reject the request WHEN the id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent
					.put(updateQuestionUrl(pathValue))
					.send(VALID_QUESTION_FIELDS);

				// Assert
				expectValidationError(response, [{ path: ["id"], ...issue }]);
			},
		);

		it.each(INVALID_QUESTION_FIELDS_CASES)(
			"SHOULD reject the request without changing anything WHEN $reason",
			async ({ body, issue }) => {
				// Arrange
				const { questionId } = await insertOwnQuestion();
				const questionRowBefore = await selectTunnelRows.question(questionId);

				// Act
				const response = await player.agent
					.put(updateQuestionUrl(questionId))
					.send(body);

				// Assert
				expectValidationError(response, [issue]);
				expect(await selectTunnelRows.question(questionId)).toStrictEqual(
					questionRowBefore,
				);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse, changing nothing, WHEN the question belongs to another account, even in a public theme", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});
			const questionId = await insertTunnelRows.question({
				userId: other.userId,
				themeId,
			});
			const questionRowBefore = await selectTunnelRows.question(questionId);

			// Act
			const response = await player.agent
				.put(updateQuestionUrl(questionId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.QUESTION_NOT_FOUND,
				`No question with id : ${questionId}`,
			);
			expect(await selectTunnelRows.question(questionId)).toStrictEqual(
				questionRowBefore,
			);
		});

		it("SHOULD refuse WHEN the question does not exist", async () => {
			// Act
			const response = await player.agent
				.put(updateQuestionUrl(NON_EXISTENT_ID))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.QUESTION_NOT_FOUND,
				`No question with id : ${NON_EXISTENT_ID}`,
			);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app)
				.put(updateQuestionUrl(1))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the update fails", async () => {
			// Arrange
			const { questionId } = await insertOwnQuestion();
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelQuestion.prototype, "update").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent
				.put(updateQuestionUrl(questionId))
				.send(VALID_QUESTION_FIELDS);

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[PUT ${updateQuestionUrl(questionId)}] Failed to update question`,
			});
		});
	});
});
