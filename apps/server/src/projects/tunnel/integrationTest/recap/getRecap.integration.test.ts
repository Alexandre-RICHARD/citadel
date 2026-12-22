import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import type { RecapDto } from "@citadel/specs/src/projects/tunnel/dto/recap/recapDto.type.ts";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { ValidationIssueCodeEnum } from "@citadel/specs/src/specUtils/error/validationIssueCode.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";

import { app } from "../../../../app.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectNotFound } from "../../../../testUtils/integration/expectNotFound.ts";
import { expectValidationError } from "../../../../testUtils/integration/expectValidationError.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";
import type { GameActionBean } from "../../bean/game/gameActionBean.type.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

async function play(
	gameId: number,
	game: HostGameDto,
	actions: GameActionBean[],
): Promise<HostGameDto> {
	let current = game;
	for (const action of actions) {
		// eslint-disable-next-line no-await-in-loop -- chaque action part avec le numéro rendu par la précédente
		const response = await host.agent
			.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
			.send({ lastSeq: current.lastSeq, action });
		current = response.body as HostGameDto;
	}
	return current;
}

// Une partie où la première équipe encaisse la première question, puis dont le résultat est verrouillé
async function prepareLockedGame(): Promise<HostGameDto> {
	const { gameId, game } = await prepareTunnelGame(host, { draw: true });
	const [firstTeam] = game.teams;
	if (firstTeam === undefined) throw new Error("No team prepared");
	await host.agent.put(`${ApiPrefixEnum.TUNNEL}/teams/${firstTeam.id}`).send({
		name: firstTeam.name,
		color: firstTeam.color,
		members: ["camille", "Élodie"],
	});
	const started = (
		await host.agent.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/start`)
	).body as HostGameDto;
	const [theme] = started.themes;
	if (theme === undefined) throw new Error("No theme drawn");
	return play(gameId, started, [
		{ type: GameActionEnum.CHOOSE_THEME, gameThemeId: theme.id },
		{ type: GameActionEnum.SHOW_QUESTION },
		{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
		{ type: GameActionEnum.BANK_STREAK },
		{ type: GameActionEnum.FINISH_GAME },
		{ type: GameActionEnum.LOCK_RESULT },
	]);
}

describe("getRecap", () => {
	describe("200 OK", () => {
		it("SHOULD show the official ranking and the validated questions WHEN the result is locked", async () => {
			// Arrange
			const locked = await prepareLockedGame();
			const [winner] = locked.teams;

			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/recap/${locked.recapToken}`,
			);

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			const recap = response.body as RecapDto;
			expect(recap.winnerTeamIds).toEqual([winner?.id]);
			expect(recap.teams[0]).toMatchObject({
				id: winner?.id,
				rank: 1,
				score: 1,
				members: ["C.", "É."],
			});
			expect(recap.themes[0]?.questions).toEqual([
				expect.objectContaining({
					number: 1,
					statement: "Énoncé 1",
					answer: "Réponse 1",
					validatedByTeamId: winner?.id,
				}),
			]);
		});
	});

	describe("400 Bad Request", () => {
		it("SHOULD reject the request WHEN the token is malformed", async () => {
			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/recap/short`,
			);

			// Assert
			expectValidationError(response, [
				{
					path: ["token"],
					code: ValidationIssueCodeEnum.INVALID_FORMAT,
					message: "Token should be 24 letters or digits",
				},
			]);
		});
	});

	describe("404 Not Found", () => {
		it("SHOULD refuse WHEN the result is not locked yet", async () => {
			// Arrange
			const { game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/recap/${game.recapToken}`,
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				"No such recap",
			);
		});

		it("SHOULD refuse WHEN the token matches no game", async () => {
			// Act
			const response = await request(app).get(
				`${ApiPrefixEnum.TUNNEL}/recap/${"a".repeat(24)}`,
			);

			// Assert
			expectNotFound(
				response,
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				"No such recap",
			);
		});
	});
});
