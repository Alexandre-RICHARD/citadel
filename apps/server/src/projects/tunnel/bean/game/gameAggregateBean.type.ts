import type { GameBean } from "./gameBean.type.ts";
import type { GameEventBean } from "./gameEventBean.type.ts";
import type { GameTeamBean } from "./gameTeamBean.type.ts";
import type { GameThemeBean } from "./gameThemeBean.type.ts";

// Une partie entière, chargée en une fois : de quoi rejouer son journal et construire ce que voit chaque écran.
// themes, teams et events sont triés (position, ordre de passage, seq)
export type GameAggregateBean = {
	game: GameBean;
	themes: GameThemeBean[];
	teams: GameTeamBean[];
	events: GameEventBean[];
};
