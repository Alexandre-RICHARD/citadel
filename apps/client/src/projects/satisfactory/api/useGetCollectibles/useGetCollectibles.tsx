import { useMemo } from "react";

import type { Collectible } from "../../type/collectible.type";
import { creaturesDtoToFmMapper } from "./creaturesDtoToFmMapper";
import { dropPodsDtoToFmMapper } from "./dropPodsDtoToFmMapper";
import { itemPickupsDtoToFmMapper } from "./itemPickupsDtoToFmMapper";
import { unlockItemsDtoToFmMapper } from "./unlockItemsDtoToFmMapper";
import { useGetCreatures } from "./useGetCreatures";
import { useGetDropPods } from "./useGetDropPods";
import { useGetItemPickups } from "./useGetItemPickups";
import { useGetUnlockItems } from "./useGetUnlockItems";

export function useGetCollectibles(refreshDelay: number): Collectible[] {
	const { data: itemPickupsDto } = useGetItemPickups(refreshDelay);
	const { data: dropPodsDto } = useGetDropPods(refreshDelay);
	const { data: unlockItemsDto } = useGetUnlockItems(refreshDelay);
	const { data: creaturesDto } = useGetCreatures(refreshDelay);

	return useMemo(
		() => [
			...itemPickupsDtoToFmMapper(itemPickupsDto?.data ?? []),
			...dropPodsDtoToFmMapper(dropPodsDto?.data ?? []),
			...unlockItemsDtoToFmMapper(unlockItemsDto?.data ?? []),
			...creaturesDtoToFmMapper(creaturesDto?.data ?? []),
		],
		[itemPickupsDto, dropPodsDto, unlockItemsDto, creaturesDto],
	);
}
