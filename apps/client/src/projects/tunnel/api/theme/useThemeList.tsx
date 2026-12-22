import { useSuspenseQuery } from "@tanstack/react-query";

import { fromThemeListDtoToThemeListFm } from "../model/fromThemeListDtoToThemeListFm";
import type { ThemeFm } from "../model/themeFm.type";
import { themeListQueryOptions } from "./themeListQueryOptions";

// Mes thèmes et les thèmes publics. Suspend jusqu'au chargement ; une erreur remonte au QueryErrorBoundary le plus proche
export function useThemeList(): ThemeFm[] {
	return useSuspenseQuery({
		...themeListQueryOptions,
		select: fromThemeListDtoToThemeListFm,
	}).data;
}
