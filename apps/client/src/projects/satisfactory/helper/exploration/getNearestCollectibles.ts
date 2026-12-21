import type { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import type { Collectible } from "../../type/collectible.type";
import type { Location } from "../../type/location.type";
import { getDistance } from "./getDistance";

type Args = {
	collectibles: readonly Collectible[];
	ignoredIds: ReadonlySet<string>;
	from: Location;
	maxDistance: number;
	maxPerCategory: number;
};

// Les plus proches de chaque catégorie, du plus près au plus loin
export function getNearestCollectibles({
	collectibles,
	ignoredIds,
	from,
	maxDistance,
	maxPerCategory,
}: Args): Collectible[] {
	const countByCategory = new Map<CollectibleCategoryEnum, number>();

	return collectibles
		.filter(({ id }) => !ignoredIds.has(id))
		.map((collectible) => ({
			collectible,
			distance: getDistance(from, collectible.location),
		}))
		.filter(({ distance }) => distance <= maxDistance)
		.toSorted((first, second) => first.distance - second.distance)
		.filter(({ collectible: { category } }) => {
			const count = countByCategory.get(category) ?? 0;
			countByCategory.set(category, count + 1);
			return count < maxPerCategory;
		})
		.map(({ collectible }) => collectible);
}
