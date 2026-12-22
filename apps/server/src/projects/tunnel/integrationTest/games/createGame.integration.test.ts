import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { gameCodeRules } from "@citadel/specs/src/projects/tunnel/helper/gameCode/gameCodeRules.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectAuthenticationRequired } from "../../../../testUtils/integration/expectAuthenticationRequired.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";

const URL = `${ApiPrefixEnum.TUNNEL}/games`;

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

describe("createGame", () => {
	describe("201 Created", () => {
		it("SHOULD create a draft with an unambiguous code WHEN the name is valid", async () => {
			// Act
			const response = await host.agent
				.post(URL)
				.send({ name: "  Nouvel an  " });

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.CREATED);
			expect(response.body).toMatchObject({
				name: "Nouvel an",
				status: GameStatusEnum.DRAFT,
				themeCount: 0,
				teamCount: 0,
				startedAt: null,
			});
			expect((response.body as { code: string }).code).toMatch(
				new RegExp(`^[${gameCodeRules.alphabet}]{${gameCodeRules.length}}$`),
			);
		});
	});

	describe("400 Bad Request", () => {
		it("SHOULD reject the request WHEN the name is blank", async () => {
			// Act
			const response = await host.agent.post(URL).send({ name: "   " });

			// Assert
			expectValidationError(response, [
				{
					path: ["name"],
					code: ValidationIssueCodeEnum.TOO_SHORT,
					limit: 1,
					message: "Name should contain at least 1 character",
				},
			]);
		});
	});

	describe("401 Unauthorized", () => {
		it("SHOULD reject the request WHEN no session is sent", async () => {
			// Act
			const response = await request(app).post(URL).send({ name: "Nouvel an" });

			// Assert
			expectAuthenticationRequired(response);
		});
	});
});
