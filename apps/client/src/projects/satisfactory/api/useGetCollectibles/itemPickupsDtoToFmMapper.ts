import type { ItemPickupDto } from "@citadel/specs/src/projects/satisfactory/dto/itemPickupDto.type";

import { getItemCategory } from "../../helper/exploration/getItemCategory";
import { toMeters } from "../../helper/exploration/toMeters";
import type { Collectible } from "../../type/collectible.type";

const GIFT_CLASS_NAME = "Desc_Gift_C";

export function itemPickupsDtoToFmMapper(dto: ItemPickupDto[]): Collectible[] {
	return dto
		.filter(({ Item }) => Item.Amount > 0 && Item.ClassName !== GIFT_CLASS_NAME)
		.map(({ ID, Item, location }) => ({
			id: ID,
			category: getItemCategory(Item.ClassName),
			name: Item.Name,
			itemClassName: Item.ClassName,
			amount: Item.Amount,
			detail: undefined,
			location: toMeters(location),
		}));
}
