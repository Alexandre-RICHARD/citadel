import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";

export function findGameTheme(
	aggregate: GameAggregateBean,
	themeId: number,
): GameThemeBean {
	const theme = aggregate.themes.find(({ id }) => id === themeId);
	if (theme === undefined) throw new Error(`Unknown game theme: ${themeId}`);
	return theme;
}
