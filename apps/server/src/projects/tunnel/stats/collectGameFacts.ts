import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameEventBean } from "../bean/game/gameEventBean.type.ts";
import { computeTeamScore } from "../engine/computeTeamScore.ts";
import { computeThemePot } from "../engine/computeThemePot.ts";
import { replayGame } from "../engine/replayGame.ts";
import type { BankResult } from "../engine/type/bankResult.type.ts";
import type { GameState } from "../engine/type/gameState.type.ts";
import type { GameFacts } from "./gameFacts.type.ts";

type Turn = { teamId: number; themeId: number; successIds: Set<number> };

function keepUntilLock(aggregate: GameAggregateBean): GameAggregateBean {
	const lockIndex = aggregate.events.findLastIndex(
		({ type, undoneAt }) =>
			type === GameEventTypeEnum.RESULT_LOCKED && undoneAt === null,
	);
	return lockIndex === -1
		? aggregate
		: { ...aggregate, events: aggregate.events.slice(0, lockIndex + 1) };
}

function findBank({ scene }: GameState): BankResult | null {
	return scene.type === SceneEnum.BANKED ||
		scene.type === SceneEnum.CORRECT_ANSWER
		? scene.bank
		: null;
}

// Regarde la partie se rejouer, événement par événement, et note ce que l'état final ne garde pas
class GameFactsCollector {
	readonly facts: Omit<GameFacts, "state">;

	private turn: Turn | null = null;

	private turnNumber = 1;

	constructor(private readonly teamIds: number[]) {
		this.facts = {
			turnCount: 0,
			endedAt: null,
			answers: [],
			streaks: [],
			banks: [],
			lostPots: [],
			decisions: [],
			scoresByTurn: [new Map(teamIds.map((id) => [id, 0]))],
		};
	}

	observe(event: GameEventBean, state: GameState): void {
		this.noteEvent(event, state);
		// Le numéro du tour n'avance qu'à la fin d'un tour : ses points sont alors encaissés
		if (state.turnNumber !== this.turnNumber) {
			this.turnNumber = state.turnNumber;
			this.noteBank(state);
			this.closeStreak(
				event.type === GameEventTypeEnum.ANSWER_JUDGED &&
					event.payload.verdict === VerdictEnum.WRONG,
			);
			this.facts.scoresByTurn.push(
				new Map(this.teamIds.map((id) => [id, computeTeamScore(state, id)])),
			);
		}
		if (state.status === GameStatusEnum.FINISHED)
			this.facts.endedAt ??= event.createdAt;
	}

	// hasFallen : la série se termine sur une erreur. Une partie arrêtée en plein tour laisse une série ouverte
	closeStreak(hasFallen: boolean): void {
		if (this.turn === null) return;
		const { teamId, themeId, successIds } = this.turn;
		if (successIds.size > 0)
			this.facts.streaks.push({
				teamId,
				themeId,
				length: successIds.size,
				hasFallen,
			});
		this.turn = null;
	}

	private noteEvent(event: GameEventBean, state: GameState): void {
		switch (event.type) {
			case GameEventTypeEnum.THEME_CHOSEN:
				this.turn = { ...event.payload, successIds: new Set() };
				this.facts.turnCount += 1;
				return;
			case GameEventTypeEnum.ANSWER_JUDGED:
				this.noteAnswer(event.payload, state);
				return;
			case GameEventTypeEnum.STREAK_CONTINUED:
			case GameEventTypeEnum.STREAK_BANKED:
				this.facts.decisions.push({
					teamId: event.payload.teamId,
					hasContinued: event.type === GameEventTypeEnum.STREAK_CONTINUED,
				});
				return;
			case GameEventTypeEnum.QUESTION_CANCELLED: {
				const { questionId } = event.payload;
				this.turn?.successIds.delete(questionId);
				this.facts.answers = this.facts.answers.filter(
					(answer) => answer.questionId !== questionId,
				);
				return;
			}
			default:
		}
	}

	private noteAnswer(
		answer: { teamId: number; questionId: number; verdict: VerdictEnum },
		state: GameState,
	): void {
		if (this.turn === null) return;
		const { teamId, questionId, verdict } = answer;
		const { themeId } = this.turn;
		this.facts.answers.push({ teamId, themeId, questionId, verdict });
		if (verdict !== VerdictEnum.WRONG) {
			this.turn.successIds.add(questionId);
			return;
		}
		const points = computeThemePot(
			state.themeQuestions.get(themeId) ?? [],
			state.questions,
		);
		if (points > 0) this.facts.lostPots.push({ teamId, themeId, points });
	}

	private noteBank(state: GameState): void {
		const bank = findBank(state);
		if (this.turn === null || bank === null) return;
		const { teamId, themeId } = this.turn;
		this.facts.banks.push({ teamId, themeId, ...bank });
	}
}

export function collectGameFacts(aggregate: GameAggregateBean): GameFacts {
	const collector = new GameFactsCollector(aggregate.teams.map(({ id }) => id));
	const state = replayGame(keepUntilLock(aggregate), (event, current) =>
		collector.observe(event, current),
	);
	collector.closeStreak(false);
	return { ...collector.facts, state };
}
