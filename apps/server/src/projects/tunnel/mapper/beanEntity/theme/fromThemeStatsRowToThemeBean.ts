import type { ThemeBean } from "../../../bean/themeBean.type.ts";
import type { ThemeStatsRow } from "../../../dbType/themeStatsRow.type.ts";

// Un thème sans question du compte a des SUM à NULL
function toCount(value: number | string | null): number {
	return Number(value ?? 0);
}

export function fromThemeStatsRowToThemeBean(row: ThemeStatsRow): ThemeBean {
	return {
		id: row.id,
		name: row.name,
		icon: row.icon,
		color: row.color,
		isPublic: Boolean(row.isPublic),
		questionCountByDifficulty: [
			toCount(row.easyCount),
			toCount(row.intermediateCount),
			toCount(row.hardCount),
			toCount(row.extremeCount),
		],
		usedQuestionCount: toCount(row.usedCount),
	};
}
