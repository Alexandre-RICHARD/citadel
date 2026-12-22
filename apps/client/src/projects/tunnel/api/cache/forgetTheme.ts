import { removeById } from "@citadel/common/src/universal/array/removeById";
import type { QueryClient } from "@tanstack/react-query";

import { tunnelQueryKeys } from "../tunnelQueryKeys";
import { updateCachedThemes } from "./updateCachedThemes";

// Thème supprimé : il quitte la liste, et ses questions quittent le cache
export function forgetTheme(queryClient: QueryClient, themeId: number): void {
	queryClient.removeQueries({
		queryKey: tunnelQueryKeys.themeQuestions(themeId),
	});
	updateCachedThemes(queryClient, (themes) => removeById(themes, themeId));
}
