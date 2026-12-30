import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import type { StatsFigure } from "./statsFigure.type";
import type { StatsSlideTypeEnum } from "./statsSlideType.enum";

// Un écran du défilé des stats, avec ce qu'il montre
export type StatsSlide =
	| { type: StatsSlideTypeEnum.RANKING }
	| { type: StatsSlideTypeEnum.THEMES; themes: GameStatsFm["themes"] }
	| { type: StatsSlideTypeEnum.RACE; race: GameStatsFm["scoreRace"] }
	| { type: StatsSlideTypeEnum.STEALS; steals: GameStatsFm["steals"] }
	| { type: StatsSlideTypeEnum.SUCCESSES; successes: GameStatsFm["successes"] }
	| {
			type: StatsSlideTypeEnum.TROPHY;
			trophy: GameStatsFm["trophies"][number];
	  }
	| {
			type: StatsSlideTypeEnum.CURSED_QUESTION;
			question: NonNullable<GameStatsFm["cursedQuestion"]>;
	  }
	| { type: StatsSlideTypeEnum.FIGURE; figure: StatsFigure };
