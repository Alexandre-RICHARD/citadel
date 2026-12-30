import type { GameStatsDto } from "@citadel/specs/src/projects/tunnel/dto/stats/gameStatsDto.type.ts";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { TrophyEnum } from "@citadel/specs/src/projects/tunnel/enum/trophy.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import { buildGameStatsDto } from "./buildGameStatsDto.ts";

const RED = 1;
const BLUE = 2;
const GREEN = 3;
const THEME_A = 100;
const THEME_B = 200;
const TEN_MINUTES = 600_000;

const { CORRECT, BONUS, WRONG } = VerdictEnum;
const bank: GameActionBean = { type: GameActionEnum.BANK_STREAK };
const finishAndLock: GameActionBean[] = [
	{ type: GameActionEnum.FINISH_GAME },
	{ type: GameActionEnum.LOCK_RESULT },
];

// Un tour : le thème, puis chaque réponse, en continuant entre deux
function turn(gameThemeId: number, ...verdicts: VerdictEnum[]) {
	return [
		{ type: GameActionEnum.CHOOSE_THEME, gameThemeId },
		...verdicts.flatMap((verdict, index) => [
			...(index === 0 ? [] : [{ type: GameActionEnum.CONTINUE_STREAK }]),
			{ type: GameActionEnum.SHOW_QUESTION },
			{ type: GameActionEnum.JUDGE, verdict },
		]),
	] as GameActionBean[];
}

function play(actions: GameActionBean[]) {
	return playGameActions(
		buildGameAggregate({
			themes: [
				[1, 1, 2, 2, 3, 3, 4, 4],
				[1, 1, 1, 1],
			],
			reserves: [[], [1]],
			teamCount: 3,
		}),

		actions,
		new Date(TEN_MINUTES),
	);
}

// L'exemple du cahier des charges (§3) : Vert vole 8 points à Bleu, tombé sur la question 6
const exampleTurns = [
	...turn(THEME_A, CORRECT, CORRECT),
	bank,
	...turn(THEME_A, CORRECT, BONUS, CORRECT, WRONG),
	...turn(THEME_A, CORRECT),
	bank,
];

function winnersOf(stats: GameStatsDto, type: TrophyEnum) {
	return stats.trophies.find((trophy) => trophy.type === type)?.winners;
}

describe("buildGameStatsDto.ts", () => {
	describe("charts", () => {
		const stats = buildGameStatsDto(play([...exampleTurns, ...finishAndLock]));

		it("SHOULD give each question to the team that banked it, and lump the unplayed points together", () => {
			const [themeA] = stats.themes;

			expect(themeA?.segments.map(({ teamId }) => teamId)).toEqual([
				RED,
				RED,
				GREEN,
				GREEN,
				GREEN,
				GREEN,
			]);
			expect(themeA?.remainingPoints).toBe(10);
		});

		it("SHOULD record the scores at the start, then after each turn", () => {
			expect(stats.scoreRace).toEqual([
				{ teamId: RED, scores: [0, 2, 2, 2] },
				{ teamId: BLUE, scores: [0, 0, 0, 0] },
				{ teamId: GREEN, scores: [0, 0, 0, 11] },
			]);
		});

		it("SHOULD tell who stole from whom", () => {
			expect(stats.steals).toEqual([
				{ thiefTeamId: GREEN, victimTeamId: BLUE, points: 8 },
			]);
		});

		it("SHOULD count the right answers of a team by level", () => {
			expect(
				stats.successes.filter(({ teamId }) => teamId === BLUE),
			).toMatchObject([
				{ correctCount: 0, answerCount: 0 },
				{ correctCount: 2, answerCount: 2 },
				{ correctCount: 1, answerCount: 2 },
				{ correctCount: 0, answerCount: 0 },
			]);
		});

		it("SHOULD sum up the game in figures", () => {
			expect(stats.figures).toEqual({
				durationMs: TEN_MINUTES,
				turnCount: 3,
				playedQuestionCount: 6,
				questionCount: 12,
				stolenPoints: 8,
			});
		});
	});

	describe("trophies", () => {
		const stats = buildGameStatsDto(play([...exampleTurns, ...finishAndLock]));

		it("SHOULD reward the longest streak and the finest fall", () => {
			for (const type of [TrophyEnum.LONGEST_TUNNEL, TrophyEnum.FINEST_FALL])
				expect(winnersOf(stats, type)).toMatchObject([
					{ teamId: BLUE, value: 3, themeId: THEME_A },
				]);
		});

		it("SHOULD reward the heist, the jackpot, the lost pot and the pigeon", () => {
			expect(winnersOf(stats, TrophyEnum.HEIST)).toMatchObject([
				{ teamId: GREEN, value: 8, victimTeamIds: [BLUE] },
			]);
			expect(winnersOf(stats, TrophyEnum.JACKPOT)).toMatchObject([
				{ teamId: GREEN, value: 11 },
			]);
			expect(winnersOf(stats, TrophyEnum.SO_CLOSE)).toMatchObject([
				{ teamId: BLUE, value: 8 },
			]);
			expect(winnersOf(stats, TrophyEnum.PIGEON)).toMatchObject([
				{ teamId: BLUE, value: 8 },
			]);
		});

		it("SHOULD compare how often teams go on, not how many times", () => {
			expect(winnersOf(stats, TrophyEnum.DAREDEVIL)).toMatchObject([
				{ teamId: BLUE, value: 3, outOf: 3 },
			]);
			expect(winnersOf(stats, TrophyEnum.CAUTIOUS)).toMatchObject([
				{ teamId: RED, value: 1, outOf: 2 },
			]);
		});

		it("SHOULD name every tied team once, with its first example, WHEN streaks are equal", () => {
			const tied = buildGameStatsDto(
				play([
					...turn(THEME_A, CORRECT, CORRECT, WRONG),
					...turn(THEME_B, CORRECT, CORRECT, WRONG),
					...turn(THEME_B, WRONG),
					...turn(THEME_B, CORRECT, CORRECT),
					...finishAndLock,
				]),
			);

			expect(winnersOf(tied, TrophyEnum.LONGEST_TUNNEL)).toMatchObject([
				{ teamId: RED, themeId: THEME_A },
				{ teamId: BLUE, themeId: THEME_B },
			]);
		});

		it("SHOULD leave out a trophy WHEN nobody deserves it", () => {
			const quiet = buildGameStatsDto(play(finishAndLock));

			expect(quiet.trophies).toEqual([]);
			expect(quiet.cursedQuestion).toBeNull();
		});
	});

	describe("cursed question", () => {
		it("SHOULD keep the answer secret WHEN nobody found it", () => {
			const stats = buildGameStatsDto(
				play([
					...turn(THEME_B, WRONG),
					...turn(THEME_B, WRONG),
					...finishAndLock,
				]),
			);

			expect(stats.cursedQuestion).toMatchObject({
				statement: "Énoncé 201",
				answer: null,
				fallenTeamIds: [RED, BLUE],
			});
		});

		it("SHOULD show the answer WHEN a team found it", () => {
			const stats = buildGameStatsDto(
				play([
					...turn(THEME_B, WRONG),
					...turn(THEME_B, WRONG),
					...turn(THEME_B, CORRECT),
					bank,
					...finishAndLock,
				]),
			);

			expect(stats.cursedQuestion?.answer).toBe("Réponse 201");
		});
	});

	describe("what does not count", () => {
		it("SHOULD forget the answers to a question WHEN it is cancelled", () => {
			const stats = buildGameStatsDto(
				play([
					...turn(THEME_B, BONUS),
					{ type: GameActionEnum.CANCEL_QUESTION },
					{ type: GameActionEnum.WITHDRAW },
					...finishAndLock,
				]),
			);

			expect(stats.trophies).toEqual([]);
			expect(
				stats.successes.every(({ answerCount }) => answerCount === 0),
			).toBe(true);
		});

		it("SHOULD stay as they were at the lock WHEN the game goes on for fun", () => {
			const locked = play([...exampleTurns, ...finishAndLock]);
			const continued = playGameActions(locked, [
				{ type: GameActionEnum.START_FREE_PLAY },
				...turn(THEME_B, BONUS, BONUS, BONUS, BONUS),
			]);

			expect(buildGameStatsDto(continued)).toEqual(buildGameStatsDto(locked));
		});

		it("SHOULD end the race on the official scores WHEN points are adjusted after the last turn", () => {
			const stats = buildGameStatsDto(
				play([
					...exampleTurns,
					{ type: GameActionEnum.FINISH_GAME },
					{
						type: GameActionEnum.ADJUST_SCORE,
						teamId: BLUE,
						points: 5,
						reason: "Jeu bonus",
					},
					{ type: GameActionEnum.LOCK_RESULT },
				]),
			);

			expect(stats.scoreRace[1]?.scores).toEqual([0, 0, 0, 0, 5]);
		});
	});
});
