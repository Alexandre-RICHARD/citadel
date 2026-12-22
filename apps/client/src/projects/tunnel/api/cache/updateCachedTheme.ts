import { replaceById } from "@citadel/common/src/universal/array/replaceById";
import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { QueryClient } from "@tanstack/react-query";

import { updateCachedThemes } from "./updateCachedThemes";

export function updateCachedTheme(
	queryClient: QueryClient,
	themeId: number,
	update: (theme: ThemeDto) => ThemeDto,
): void {
	updateCachedThemes(queryClient, (themes) =>
		replaceById(themes, themeId, update),
	);
}
