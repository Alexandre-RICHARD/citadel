import { TrophyEnum } from "@citadel/specs/src/projects/tunnel/enum/trophy.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { describe, expect, it } from "vitest";

import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { buildStatsSlides } from "./buildStatsSlides";
import { StatsSlideTypeEnum } from "./statsSlideType.enum";

const emptyStats: GameStatsFm = {
	themes: [],
	scoreRace: [],
	steals: [],
	successes: [],
	trophies: [],
	cursedQuestion: null,
	figures: {
		durationMs: null,
		turnCount: 0,
		playedQuestionCount: 0,
		questionCount: 0,
		stolenPoints: 0,
	},
};

function buildTheme(id: number): GameStatsFm["themes"][number] {
	return {
		id,
		name: `Thème ${id}`,
		icon: "🎬",
		color: TunnelColorEnum.TEAL,
		segments: [],
		remainingPoints: 1,
	};
}

describe("buildStatsSlides.ts", () => {
	describe("Order of the slides", () => {
		it("SHOULD show the ranking, the charts, the trophies, then the figures", () => {
			const slides = buildStatsSlides({
				...emptyStats,
				themes: [buildTheme(1)],
				steals: [{ thiefTeamId: 1, victimTeamId: 2, points: 3 }],
				trophies: [{ type: TrophyEnum.JACKPOT, winners: [] }],
			});

			expect([...new Set(slides.map(({ type }) => type))]).toEqual([
				StatsSlideTypeEnum.RANKING,
				StatsSlideTypeEnum.THEMES,
				StatsSlideTypeEnum.RACE,
				StatsSlideTypeEnum.STEALS,
				StatsSlideTypeEnum.TROPHY,
				StatsSlideTypeEnum.FIGURE,
			]);
		});
	});

	describe("Slides without content", () => {
		it("SHOULD skip the steals WHEN nobody stole anything", () => {
			expect(
				buildStatsSlides(emptyStats).map(({ type }) => type),
			).not.toContain(StatsSlideTypeEnum.STEALS);
		});
	});

	describe("Themes", () => {
		it("SHOULD spread evenly over two slides WHEN there are more than eight themes", () => {
			const themes = Array.from({ length: 9 }, (_, index) => buildTheme(index));
			const slides = buildStatsSlides({ ...emptyStats, themes });

			expect(
				slides.flatMap((slide) =>
					slide.type === StatsSlideTypeEnum.THEMES ? [slide.themes.length] : [],
				),
			).toEqual([5, 4]);
		});
	});
});
