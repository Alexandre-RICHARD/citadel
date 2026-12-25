import { useMemo } from "react";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import type { Collectible } from "../../type/collectible.type";
import { creaturesDtoToFmMapper } from "./creaturesDtoToFmMapper";
import { dropPodsDtoToFmMapper } from "./dropPodsDtoToFmMapper";
import { itemPickupsDtoToFmMapper } from "./itemPickupsDtoToFmMapper";
import { unlockItemsDtoToFmMapper } from "./unlockItemsDtoToFmMapper";
import { useGetCreatures } from "./useGetCreatures";
import { useGetDropPods } from "./useGetDropPods";
import { useGetItemPickups } from "./useGetItemPickups";
import { useGetUnlockItems } from "./useGetUnlockItems";

const ITEM_PICKUP_CATEGORIES = [
	CollectibleCategoryEnum.MercerSphere,
	CollectibleCategoryEnum.Somersloop,
	CollectibleCategoryEnum.PowerSlug,
	CollectibleCategoryEnum.AlienRemains,
	CollectibleCategoryEnum.GroundItem,
	CollectibleCategoryEnum.Foraging,
];

// Une lecture n'est faite que si l'une de ses catégories est affichée : moins de requêtes au jeu
export function useGetCollectibles(
	refreshDelay: number,
	hiddenCategories: readonly CollectibleCategoryEnum[],
): Collectible[] {
	function isShown(category: CollectibleCategoryEnum): boolean {
		return !hiddenCategories.includes(category);
	}

	const { data: itemPickupsDto } = useGetItemPickups(
		refreshDelay,
		ITEM_PICKUP_CATEGORIES.some(isShown),
	);
	const { data: dropPodsDto } = useGetDropPods(
		refreshDelay,
		isShown(CollectibleCategoryEnum.HardDrive),
	);
	const { data: unlockItemsDto } = useGetUnlockItems(
		refreshDelay,
		isShown(CollectibleCategoryEnum.Cassette),
	);
	const { data: creaturesDto } = useGetCreatures(
		refreshDelay,
		isShown(CollectibleCategoryEnum.Enemy),
	);

	return useMemo(
		() =>
			[
				...itemPickupsDtoToFmMapper(itemPickupsDto?.data ?? []),
				...dropPodsDtoToFmMapper(dropPodsDto?.data ?? []),
				...unlockItemsDtoToFmMapper(unlockItemsDto?.data ?? []),
				...creaturesDtoToFmMapper(creaturesDto?.data ?? []),
			].filter(({ category }) => !hiddenCategories.includes(category)),
		[
			itemPickupsDto,
			dropPodsDto,
			unlockItemsDto,
			creaturesDto,
			hiddenCategories,
		],
	);
}
