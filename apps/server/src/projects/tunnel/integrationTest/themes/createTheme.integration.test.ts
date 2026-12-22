import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { buildUniqueWord } from "../../../../testUtils/integration/buildUniqueWord.ts";
import { expectAuthenticationRequired } from "../../../../testUtils/integration/expectAuthenticationRequired.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { expectInternalServerError } from "../../../../testUtils/integration/expectInternalServerError.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";
import { simulatedDatabaseFailure } from "../../../../testUtils/integration/simulatedDatabaseFailure.ts";
import { insertTunnelRows } from "../../../../testUtils/integration/tunnel/insertTunnelRows.ts";
import { INVALID_THEME_FIELDS_CASES } from "../../../../testUtils/integration/tunnel/invalidThemeFieldsCases.ts";
import { selectTunnelRows } from "../../../../testUtils/integration/tunnel/selectTunnelRows.ts";
import { watchErrorLogs } from "../../../../testUtils/integration/watchErrorLogs.ts";
import { TunnelTheme } from "../../models/TunnelTheme.ts";

const CREATE_THEME_URL = `${ApiPrefixEnum.TUNNEL}/themes`;

let player: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	player = await openSignedInAgent();
});

describe("createTheme", () => {
	describe("201 Created", () => {
		it("SHOULD create a private theme of the account and return it without any question", async () => {
			// Arrange
			const name = `Cinéma ${buildUniqueWord()}`;

			// Act
			const response = await player.agent
				.post(CREATE_THEME_URL)
				.send({ name: `  ${name} `, icon: "🎬", color: TunnelColorEnum.TEAL });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			const themeId = (response.body as { id: number }).id;
			expect(response.body).toStrictEqual({
				id: themeId,
				name,
				icon: "🎬",
				color: TunnelColorEnum.TEAL,
				isPublic: false,
				questionCountByDifficulty: [0, 0, 0, 0],
				usedQuestionCount: 0,
			});
			expect(await selectTunnelRows.theme(themeId)).toMatchObject({
				userId: player.userId,
				name,
				icon: "🎬",
				color: TunnelColorEnum.TEAL,
			});
		});

		it("SHOULD accept the name of a public theme, and of a theme of another account", async () => {
			// Arrange
			const other = await openSignedInAgent();
			const name = `Histoire ${buildUniqueWord()}`;
			await insertTunnelRows.theme({ userId: null, name });
			await insertTunnelRows.theme({ userId: other.userId, name });

			// Act
			const response = await player.agent
				.post(CREATE_THEME_URL)
				.send({ name, icon: "🏰", color: TunnelColorEnum.GOLD });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
		});
	});

	describe("400 Bad Request", () => {
		it.each(INVALID_THEME_FIELDS_CASES)(
			"SHOULD reject the request WHEN $reason",
			async ({ body, issue }) => {
				// Act
				const response = await player.agent.post(CREATE_THEME_URL).send(body);

				// Assert
				expectValidationError(response, [issue]);
			},
		);
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse a name already taken by the account, ignoring case and accents", async () => {
			// Arrange
			const word = buildUniqueWord();
			await insertTunnelRows.theme({
				userId: player.userId,
				name: `Cinéma ${word}`,
			});

			// Act
			const response = await player.agent.post(CREATE_THEME_URL).send({
				name: `CINEMA ${word}`,
				icon: "🎥",
				color: TunnelColorEnum.RED,
			});

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.THEME_NAME_TAKEN,
				`A theme named CINEMA ${word} already exists`,
			);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD refuse WHEN there is no session", async () => {
			// Act
			const response = await request(app)
				.post(CREATE_THEME_URL)
				.send({ name: "Cinéma", icon: "🎬", color: TunnelColorEnum.TEAL });

			// Assert
			expectAuthenticationRequired(response);
		});
	});

	describe("500 Internal Server Error", () => {
		it("SHOULD answer a generic error and log it WHEN the creation fails", async () => {
			// Arrange
			const errorLogWatcher = await watchErrorLogs();
			vi.spyOn(TunnelTheme, "create").mockRejectedValueOnce(
				simulatedDatabaseFailure(),
			);

			// Act
			const response = await player.agent
				.post(CREATE_THEME_URL)
				.send({ name: "Cinéma", icon: "🎬", color: TunnelColorEnum.TEAL });

			// Assert
			expectInternalServerError(response);
			await errorLogWatcher.expectLogged({
				errorType: "DatabaseError",
				message: `[POST ${CREATE_THEME_URL}] Failed to create theme`,
			});
		});
	});
});
