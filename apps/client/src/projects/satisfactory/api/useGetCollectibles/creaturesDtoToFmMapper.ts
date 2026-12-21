import type { CreatureDto } from "@citadel/specs/src/projects/satisfactory/dto/creatureDto.type";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { getEnemyName } from "../../helper/exploration/getEnemyName";
import { toMeters } from "../../helper/exploration/toMeters";
import type { Collectible } from "../../type/collectible.type";

const DETAIL_BY_STATE: Partial<Record<string, string>> = {
	CS_Alert: "En alerte",
	CS_Fight: "En combat",
};

export function creaturesDtoToFmMapper(dto: CreatureDto[]): Collectible[] {
	return dto.flatMap(({ ID, ClassName, State, location }) => {
		const name = getEnemyName(ClassName);
		if (name === undefined) return [];

		return [
			{
				id: ID,
				category: CollectibleCategoryEnum.Enemy,
				name,
				itemClassName: undefined,
				amount: 1,
				detail: DETAIL_BY_STATE[State],
				location: toMeters(location),
			},
		];
	});
}
