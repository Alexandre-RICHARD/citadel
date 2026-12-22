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
import { TunnelQuestion } from "../../models/TunnelQuestion.ts";

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function deleteQuestionUrl(id: number | string): string {
	return `${ApiPrefixEnum.TUNNEL}/questions/${id}`;
}

async function insertOwnQuestion(): Promise<number> {
	const themeId = await insertTunnelRows.theme({
		userId: player.userId,
		name: buildUniqueWord(),
	});
	return insertTunnelRows.question({ userId: player.userId, themeId });
}

describe("deleteQuestion", () => {
	describe("204 No Content", () => {
		it("SHOULD delete the question", async () => {
			// Arrange
			const questionId = await insertOwnQuestion();

			// Act
			const response = await player.agent.delete(deleteQuestionUrl(questionId));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.NO_CONTENT);
			expect(await selectTunnelRows.question(questionId)).toBeNull();
		});
	});

	describe("400 Bad Request", () => {
		it.each(buildInvalidPathIdCases("ID"))(
			"SHOULD reject the request WHEN the id is $reason",
			async ({ pathValue, issue }) => {
				// Act
				const response = await player.agent.delete(
					deleteQuestionUrl(pathValue),
				);

				// Assert
				expectValidationError(response, [{ path: ["id"], ...issue }]);
			},
		);
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse, deleting nothing, WHEN the question belongs to another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: "Musique",
			});
			const questionId = await insertTunnelRows.question({
				userId: other.userId,
				themeId,
			});

			// Act
			const response = await player.agent.delete(deleteQuestionUrl(questionId));

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.QUESTION_NOT_FOUND,
				`No question with id : ${questionId}`,
			);
			expect(await selectTunnelRows.question(questionId)).not.toBeNull();
		});

		it("SHOULD refuse WHEN the question does not exist", async () => {
			// Act
			const response = await player.agent.delete(
				deleteQuestionUrl(NON_EXISTENT_ID),
			);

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
			const response = await request(app).delete(deleteQuestionUrl(1));

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the deletion fails", async () => {
			// Arrange
			const questionId = await insertOwnQuestion();
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelQuestion, "destroy").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent.delete(deleteQuestionUrl(questionId));

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[DELETE ${deleteQuestionUrl(questionId)}] Failed to delete question`,
			});
		});
	});
});
