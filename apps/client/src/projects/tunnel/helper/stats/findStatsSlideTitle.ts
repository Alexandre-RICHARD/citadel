import type { StatsSlide } from "./statsSlide.type";
import { StatsSlideTypeEnum } from "./statsSlideType.enum";
import { trophyTexts } from "./trophyTexts";

export function findStatsSlideTitle(slide: StatsSlide): string {
	switch (slide.type) {
		case StatsSlideTypeEnum.RANKING:
			return "Classement final";
		case StatsSlideTypeEnum.THEMES:
			return "Qui a pris quoi ?";
		case StatsSlideTypeEnum.RACE:
			return "La course aux points";
		case StatsSlideTypeEnum.STEALS:
			return "Les avis de recherche";
		case StatsSlideTypeEnum.SUCCESSES:
			return "Réussite par niveau";
		case StatsSlideTypeEnum.TROPHY:
			return trophyTexts[slide.trophy.type].title;
		case StatsSlideTypeEnum.CURSED_QUESTION:
			return "La question maudite";
		default:
			return slide.figure.title;
	}
}
