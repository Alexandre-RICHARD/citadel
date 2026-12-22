import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import type { QueryClient } from "@tanstack/react-query";

import { updateCachedTheme } from "./updateCachedTheme";

type CountedQuestion = { difficulty: DifficultyEnum; isUsed: boolean };

// Une question ajoutée (delta 1) ou retirée (delta -1) d'un thème : ses compteurs suivent tout de suite dans la liste
export function shiftThemeQuestionCount(
	queryClient: QueryClient,
	themeId: number,
	{ difficulty, isUsed }: CountedQuestion,
	delta: number,
): void {
	updateCachedTheme(queryClient, themeId, (theme) => ({
		...theme,
		questionCountByDifficulty: theme.questionCountByDifficulty.map(
			(count, index) =>
				index === difficulty - 1 ? Math.max(0, count + delta) : count,
		) as typeof theme.questionCountByDifficulty,
		usedQuestionCount: isUsed
			? Math.max(0, theme.usedQuestionCount + delta)
			: theme.usedQuestionCount,
	}));
}
