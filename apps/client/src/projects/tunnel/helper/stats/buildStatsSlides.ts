import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { buildFigures } from "./buildFigures";
import type { StatsSlide } from "./statsSlide.type";
import { StatsSlideTypeEnum } from "./statsSlideType.enum";

// Au-delà, les barres ne tiennent plus dans la hauteur d'une TV
const MAX_THEMES_PER_SLIDE = 8;

// Répartis également : 9 thèmes font 5 et 4, pas 8 et un tout seul
function splitThemes(themes: GameStatsFm["themes"]): GameStatsFm["themes"][] {
	const slideCount = Math.ceil(themes.length / MAX_THEMES_PER_SLIDE);
	const themesPerSlide = Math.ceil(themes.length / slideCount);
	return Array.from({ length: slideCount }, (_, index) =>
		themes.slice(index * themesPerSlide, (index + 1) * themesPerSlide),
	);
}

/**
 * Le défilé des stats, dans l'ordre : classement, graphiques, trophées, chiffres. Un écran sans rien à montrer (aucun
 * vol…) n'existe pas. La console et la TV construisent la même liste : un numéro d'écran leur suffit pour se suivre
 */
export function buildStatsSlides(stats: GameStatsFm): StatsSlide[] {
	const hasAnswers = stats.successes.some(({ answerCount }) => answerCount > 0);
	return [
		{ type: StatsSlideTypeEnum.RANKING },
		...splitThemes(stats.themes).map((themes): StatsSlide => ({
			type: StatsSlideTypeEnum.THEMES,
			themes,
		})),
		{ type: StatsSlideTypeEnum.RACE, race: stats.scoreRace },
		...(stats.steals.length > 0
			? [{ type: StatsSlideTypeEnum.STEALS as const, steals: stats.steals }]
			: []),
		...(hasAnswers
			? [
					{
						type: StatsSlideTypeEnum.SUCCESSES as const,
						successes: stats.successes,
					},
				]
			: []),
		...stats.trophies.map((trophy): StatsSlide => ({
			type: StatsSlideTypeEnum.TROPHY,
			trophy,
		})),
		...(stats.cursedQuestion === null
			? []
			: [
					{
						type: StatsSlideTypeEnum.CURSED_QUESTION as const,
						question: stats.cursedQuestion,
					},
				]),
		...buildFigures(stats.figures).map((figure): StatsSlide => ({
			type: StatsSlideTypeEnum.FIGURE,
			figure,
		})),
	];
}
