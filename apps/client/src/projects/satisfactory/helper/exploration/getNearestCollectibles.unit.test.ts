import { describe, expect, it } from "vitest";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import type { Collectible } from "../../type/collectible.type";
import { getNearestCollectibles } from "./getNearestCollectibles";

function buildCollectible(
	id: string,
	distance: number,
	category = CollectibleCategoryEnum.PowerSlug,
): Collectible {
	return {
		id,
		category,
		name: id,
		itemClassName: undefined,
		amount: 1,
		detail: undefined,
		location: { x: distance, y: 0, z: 0 },
	};
}

function getNearestIds(
	collectibles: Collectible[],
	ignoredIds: string[] = [],
): string[] {
	return getNearestCollectibles({
		collectibles,
		ignoredIds: new Set(ignoredIds),
		from: { x: 0, y: 0, z: 0 },
		maxDistance: 1000,
		maxPerCategory: 2,
	}).map(({ id }) => id);
}

const SLUGS = [
	buildCollectible("far", 300),
	buildCollectible("near", 100),
	buildCollectible("middle", 200),
];

describe("getNearestCollectibles.ts", () => {
	describe("selection", () => {
		it("SHOULD keep the two nearest of each category", () => {
			const loop = buildCollectible(
				"loop",
				900,
				CollectibleCategoryEnum.Somersloop,
			);

			expect(getNearestIds([...SLUGS, loop])).toStrictEqual([
				"near",
				"middle",
				"loop",
			]);
		});

		it("SHOULD show the next one WHEN one is ignored", () => {
			expect(getNearestIds(SLUGS, ["near"])).toStrictEqual(["middle", "far"]);
		});

		it("SHOULD leave out WHEN it is too far away", () => {
			expect(getNearestIds([buildCollectible("lost", 1001)])).toStrictEqual([]);
		});
	});
});
