import type { UnlockItemDto } from "@citadel/specs/src/projects/satisfactory/dto/unlockItemDto.type";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { toMeters } from "../../helper/exploration/toMeters";
import type { Collectible } from "../../type/collectible.type";

const CASSETTE_CLASS_NAME_PREFIX = "Tape_";

// Les casques et les personnalisations, lus au même endroit, ne sont pas des cassettes
export function unlockItemsDtoToFmMapper(dto: UnlockItemDto[]): Collectible[] {
	return dto.flatMap(({ ID, Unlocks, location }) => {
		const cassette = Unlocks.find(({ ClassName }) =>
			ClassName.startsWith(CASSETTE_CLASS_NAME_PREFIX),
		);
		if (!cassette) return [];

		return [
			{
				id: ID,
				category: CollectibleCategoryEnum.Cassette,
				name: `Cassette ${cassette.Name}`,
				itemClassName: undefined,
				amount: 1,
				detail: undefined,
				location: toMeters(location),
			},
		];
	});
}
