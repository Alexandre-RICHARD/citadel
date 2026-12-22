import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";
import { QueryTypes } from "sequelize";
import { beforeAll, describe, expect, it } from "vitest";

import { sequelize } from "../../../../configuration/sequelize.ts";
import { openSignedInAgent } from "../../../../testUtils/integration/auth/openSignedInAgent.ts";
import { expectConflict } from "../../../../testUtils/integration/expectConflict.ts";
import { prepareTunnelGame } from "../../../../testUtils/integration/tunnel/prepareTunnelGame.ts";
import type { GameActionBean } from "../../bean/game/gameActionBean.type.ts";

let host: Awaited<ReturnType<typeof openSignedInAgent>>;

beforeAll(async () => {
	host = await openSignedInAgent();
});

// Joue les actions une à une, chacune avec le dernier numéro d'événement connu, comme la tablette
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

async function readStatus(gameId: number): Promise<string | undefined> {
	const [row] = await sequelize.query<{ status: string }>(
		"SELECT status FROM tunnel_game WHERE id = :gameId",
		{ type: QueryTypes.SELECT, replacements: { gameId } },
	);
	return row?.status;
}

describe("playAction", () => {
	describe("200 OK", () => {
		it("SHOULD put the question pending and let the team decide WHEN it answers right", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const after = await play(gameId, game, [
				{
					type: GameActionEnum.CHOOSE_THEME,
					gameThemeId: game.themes[0]?.id ?? 0,
				},
				{ type: GameActionEnum.SHOW_QUESTION },
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.BONUS },
			]);

			// Assert
			expect(after).toMatchObject({
				lastSeq: 4,
				scene: SceneEnum.CORRECT_ANSWER,
				play: { phase: TurnPhaseEnum.DECIDING, successCount: 1 },
				undoable: { type: GameEventTypeEnum.ANSWER_JUDGED },
				themes: [
					{
						pot: 2,
						questions: [
							{
								state: QuestionStateEnum.PENDING,
								pointsAwarded: 2,
								attemptCount: 1,
							},
							{ state: QuestionStateEnum.TO_PLAY },
							{ state: QuestionStateEnum.TO_PLAY },
						],
					},
				],
			});
		});

		it("SHOULD bring the game back to the shown question WHEN the judgement is undone", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const after = await play(gameId, game, [
				{
					type: GameActionEnum.CHOOSE_THEME,
					gameThemeId: game.themes[0]?.id ?? 0,
				},
				{ type: GameActionEnum.SHOW_QUESTION },
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
				{ type: GameActionEnum.UNDO },
			]);

			// Assert
			expect(after).toMatchObject({
				lastSeq: 5,
				scene: SceneEnum.QUESTION,
				undoable: null,
				play: { phase: TurnPhaseEnum.QUESTION_SHOWN, wrongForbidden: true },
			});
		});

		it("SHOULD store the finished then locked status WHEN the host ends the game and locks the result", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const finished = await play(gameId, game, [
				{ type: GameActionEnum.FINISH_GAME },
			]);
			const finishedStatus = await readStatus(gameId);
			const locked = await play(gameId, finished, [
				{ type: GameActionEnum.LOCK_RESULT },
			]);

			// Assert
			expect(finishedStatus).toBe(GameStatusEnum.FINISHED);
			expect(await readStatus(gameId)).toBe(GameStatusEnum.LOCKED);
			expect(locked).toMatchObject({
				status: GameStatusEnum.LOCKED,
				scene: SceneEnum.VICTORY,
			});
		});

		it("SHOULD put a reserve question in place of the cancelled one WHEN the host cancels the shown question", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, {
				difficulties: [1, 1, 2],
				maxQuestionsPerTheme: 2,
				start: true,
			});
			const theme = game.themes[0];
			const cancelledId = theme?.questions[0]?.id;

			// Act
			const after = await play(gameId, game, [
				{ type: GameActionEnum.CHOOSE_THEME, gameThemeId: theme?.id ?? 0 },
				{ type: GameActionEnum.SHOW_QUESTION },
				{ type: GameActionEnum.CANCEL_QUESTION },
			]);

			// Assert
			expect(theme?.reserveCount).toBe(1);
			expect(after.play?.phase).toBe(TurnPhaseEnum.REPLACEMENT_CHOICE);
			expect(after.scene).toBe(SceneEnum.QUESTION_CANCELLED);
			expect(after.themes[0]?.reserveCount).toBe(0);
			expect(after.themes[0]?.questions.map(({ id }) => id)).not.toContain(
				cancelledId,
			);
			expect(after.themes[0]?.questions).toHaveLength(2);
		});

		it("SHOULD keep the locked status in the database WHEN free play starts", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const freePlay = await play(gameId, game, [
				{ type: GameActionEnum.FINISH_GAME },
				{ type: GameActionEnum.LOCK_RESULT },
				{ type: GameActionEnum.START_FREE_PLAY },
			]);

			// Assert
			expect(await readStatus(gameId)).toBe(GameStatusEnum.LOCKED);
			expect(freePlay).toMatchObject({
				status: GameStatusEnum.RUNNING,
				freePlay: true,
				scene: SceneEnum.BOARD,
			});
		});

		it("SHOULD reduce members to initials and stop the code WHEN the host closes the game", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host);
			const [team] = game.teams;
			await host.agent
				.put(`${ApiPrefixEnum.TUNNEL}/teams/${team?.id}`)
				.send({ name: team?.name, color: team?.color, members: ["camille"] });
			const started = (
				await host.agent.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/start`)
			).body as HostGameDto;

			// Act
			const closed = await play(gameId, started, [
				{ type: GameActionEnum.FINISH_GAME },
				{ type: GameActionEnum.LOCK_RESULT },
				{ type: GameActionEnum.CLOSE_GAME },
			]);

			// Assert
			expect(await readStatus(gameId)).toBe(GameStatusEnum.CLOSED);
			expect(closed.teams[0]?.members).toEqual(["C."]);
			const player = await host.agent.get(
				`${ApiPrefixEnum.TUNNEL}/play/${game.code}`,
			);
			expect(player.status).toBe(404);
		});
	});

	describe("409 Conflict", () => {
		it("SHOULD refuse a second tap WHEN it carries an outdated event number", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });
			const action: GameActionBean = {
				type: GameActionEnum.CHOOSE_THEME,
				gameThemeId: game.themes[0]?.id ?? 0,
			};
			await play(gameId, game, [action]);

			// Act
			const response = await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({ lastSeq: game.lastSeq, action });

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.STALE_GAME_STATE,
				`The screen knows event ${game.lastSeq}, the game is at ${game.lastSeq + 1}`,
			);
		});

		it("SHOULD refuse WHEN the action makes no sense at this point of the game", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({
					lastSeq: game.lastSeq,
					action: { type: GameActionEnum.SHOW_QUESTION },
				});

			// Assert
			expectConflict(
				response,
				TunnelErrorCodeEnum.ACTION_NOT_ALLOWED,
				"Action expects phase theme_chosen, game is in choosing_theme",
			);
		});
	});

	describe("200 OK with the response", () => {
		it("SHOULD answer with the success status WHEN the action is valid", async () => {
			// Arrange
			const { gameId, game } = await prepareTunnelGame(host, { start: true });

			// Act
			const response = await host.agent
				.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/actions`)
				.send({
					lastSeq: game.lastSeq,
					action: { type: GameActionEnum.SHOW_SCENE, scene: SceneEnum.RULES },
				});

			// Assert
			expect(response.status).toBe(HttpStatutCodeSuccessEnum.SUCCESS);
			expect(response.body).toMatchObject({
				scene: SceneEnum.RULES,
				lastSeq: game.lastSeq + 1,
			});
		});
	});
});
