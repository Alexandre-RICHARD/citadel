import type { StatsCursedQuestionDto } from "./statsCursedQuestionDto.type.ts";
import type { StatsFiguresDto } from "./statsFiguresDto.type.ts";
import type { StatsScoreRaceDto } from "./statsScoreRaceDto.type.ts";
import type { StatsStealDto } from "./statsStealDto.type.ts";
import type { StatsSuccessDto } from "./statsSuccessDto.type.ts";
import type { StatsThemeDto } from "./statsThemeDto.type.ts";
import type { StatsTrophyDto } from "./statsTrophyDto.type.ts";

// Les stats d'une partie verrouillée, figées au verrouillage : le hors compétition n'y change rien. trophies : sans
// ceux que personne n'a gagnés
export type GameStatsDto = {
	themes: StatsThemeDto[];
	scoreRace: StatsScoreRaceDto[];
	steals: StatsStealDto[];
	successes: StatsSuccessDto[];
	trophies: StatsTrophyDto[];
	cursedQuestion: StatsCursedQuestionDto | null;
	figures: StatsFiguresDto;
};
