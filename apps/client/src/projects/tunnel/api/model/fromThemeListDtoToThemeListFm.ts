import type { ThemeListDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeListDto.type";

import { fromThemeDtoToThemeFm } from "./fromThemeDtoToThemeFm";
import type { ThemeFm } from "./themeFm.type";

const NAME_COLLATOR = new Intl.Collator("fr-FR", { sensitivity: "base" });

// Par nom, à la française : un thème créé ou renommé de façon optimiste prend tout de suite sa place.
// null (réponse 204) se lit comme une liste vide
export function fromThemeListDtoToThemeListFm(
	themeList: ThemeListDto | null,
): ThemeFm[] {
	return (themeList ?? [])
		.map(fromThemeDtoToThemeFm)
		.sort(
			(first, second) =>
				NAME_COLLATOR.compare(first.name, second.name) ||
				Number(first.isPublic) - Number(second.isPublic),
		);
}
