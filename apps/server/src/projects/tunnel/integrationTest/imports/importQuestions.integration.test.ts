import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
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

const IMPORT_QUESTIONS_URL = `${ApiPrefixEnum.TUNNEL}/imports`;

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

function buildImportFile(themes: unknown[]): object {
	return { format: "le-tunnel", version: 1, themes };
}

function buildQuestion(statement: string): object {
	return { difficulty: 1, statement, answer: "Titanic" };
}

describe("importQuestions", () => {
	describe("201 Created", () => {
		it("SHOULD import the questions into the account and a public theme, ignoring the fields added by an export", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const publicThemeId = await insertTunnelRows.theme({
				userId: null,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent.post(IMPORT_QUESTIONS_URL).send(
				buildImportFile([
					{
						theme_id: themeId,
						name: "Ignoré",
						questions: [
							{
								id: 999,
								used: true,
								difficulty: 4,
								statement:
									"Quel film de 1997 raconte le naufrage d'un paquebot ?",
								answer: "Titanic",
								explanation: "Réalisé par **James Cameron**.",
							},
							buildQuestion("Sans explication"),
						],
					},
					{ theme_id: publicThemeId, questions: [buildQuestion("Publique")] },
				]),
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			expect(response.body).toStrictEqual({ importedQuestionCount: 3 });
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toMatchObject([
				{
					difficulty: 4,
					statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
					answer: "Titanic",
					explanation: "Réalisé par **James Cameron**.",
					hostNote: null,
				},
				{ statement: "Sans explication", explanation: null },
			]);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, publicThemeId),
			).toHaveLength(1);
		});

		it("SHOULD import duplicates as they are", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			await insertTunnelRows.question({
				userId: player.userId,
				themeId,
				statement: "Doublon",
			});

			// Act
			const response = await player.agent
				.post(IMPORT_QUESTIONS_URL)
				.send(
					buildImportFile([
						{ theme_id: themeId, questions: [buildQuestion("Doublon")] },
					]),
				);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toHaveLength(2);
		});

		it("SHOULD accept a file larger than the default 100 kB limit", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const longExplanation = "Une explication détaillée. ".repeat(30);
			const questions = Array.from({ length: 300 }, (_, index) => ({
				...buildQuestion(`Question ${index}`),
				explanation: longExplanation,
			}));

			// Act
			const response = await player.agent
				.post(IMPORT_QUESTIONS_URL)
				.send(buildImportFile([{ theme_id: themeId, questions }]));

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			expect(response.body).toStrictEqual({ importedQuestionCount: 300 });
		});
	});

	describe("400 Bad Request", () => {
		it("SHOULD report each invalid question with its position in the file", async () => {
			// Arrange
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent.post(IMPORT_QUESTIONS_URL).send(
				buildImportFile([
					{
						theme_id: themeId,
						questions: [
							buildQuestion("Valide"),
							{ difficulty: 7, statement: "Niveau hors limites", answer: "A" },
							{ difficulty: 1, statement: "", answer: "B" },
						],
					},
				]),
			);

			// Assert
			expectValidationError(response, [
				{
					path: ["themes", 0, "questions", 1, "difficulty"],
					code: ValidationIssueCodeEnum.INVALID_VALUE,
					message: "Difficulty should be 1, 2, 3 or 4",
				},
				{
					path: ["themes", 0, "questions", 2, "statement"],
					code: ValidationIssueCodeEnum.TOO_SHORT,
					limit: 1,
					message: "Statement should contain at least 1 character",
				},
			]);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toStrictEqual([]);
		});

		it("SHOULD reject a file of another format", async () => {
			// Act
			const response = await player.agent
				.post(IMPORT_QUESTIONS_URL)
				.send({ format: "quiz", version: 1, themes: [] });

			// Assert
			expectValidationError(response, [
				{
					path: ["format"],
					code: ValidationIssueCodeEnum.INVALID_VALUE,
					message: 'Format should be "le-tunnel"',
				},
				{
					path: ["themes"],
					code: ValidationIssueCodeEnum.TOO_SMALL,
					limit: 1,
					message: "Themes should contain at least 1 item",
				},
			]);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD import nothing WHEN one theme is private to another account or unknown", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const themeId = await insertTunnelRows.theme({
				userId: player.userId,
				name: buildUniqueWord(),
			});
			const otherThemeId = await insertTunnelRows.theme({
				userId: other.userId,
				name: buildUniqueWord(),
			});

			// Act
			const response = await player.agent.post(IMPORT_QUESTIONS_URL).send(
				buildImportFile([
					{ theme_id: themeId, questions: [buildQuestion("A")] },
					{ theme_id: otherThemeId, questions: [buildQuestion("B")] },
					{ theme_id: NON_EXISTENT_ID, questions: [buildQuestion("C")] },
				]),
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${otherThemeId}, ${NON_EXISTENT_ID}`,
			);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toStrictEqual([]);
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, otherThemeId),
			).toStrictEqual([]);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app)
				.post(IMPORT_QUESTIONS_URL)
				.send(
					buildImportFile([{ theme_id: 1, questions: [buildQuestion("A")] }]),
				);

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error, log it and import nothing WHEN the insertion fails", async () => {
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
				.post(IMPORT_QUESTIONS_URL)
				.send(
					buildImportFile([
						{ theme_id: themeId, questions: [buildQuestion("A")] },
					]),
				);

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[POST ${IMPORT_QUESTIONS_URL}] Failed to create questions`,
			});
			expect(
				await selectTunnelRows.questionsOfTheme(player.userId, themeId),
			).toStrictEqual([]);
		});
	});
});
