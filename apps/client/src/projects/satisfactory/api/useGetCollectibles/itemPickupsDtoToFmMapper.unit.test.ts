import { describe, expect, it } from "vitest";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { itemPickupsDtoToFmMapper } from "./itemPickupsDtoToFmMapper";

function buildPickup(itemClassName: string, amount = 1) {
	return {
		ID: "pickup-1",
		ClassName: "BP_Pickup_C",
		Item: { Name: "Item", ClassName: itemClassName, Amount: amount },
		location: { x: 100, y: -200, z: 300 },
	};
}

describe("itemPickupsDtoToFmMapper.ts", () => {
	describe("kept items", () => {
		it.each([
			{
				className: "Desc_WAT1_C",
				category: CollectibleCategoryEnum.Somersloop,
			},
			{
				className: "Desc_WAT2_C",
				category: CollectibleCategoryEnum.MercerSphere,
			},
			{
				className: "Desc_Crystal_mk3_C",
				category: CollectibleCategoryEnum.PowerSlug,
			},
			{ className: "Desc_Nut_C", category: CollectibleCategoryEnum.Foraging },
			{
				className: "Desc_Rotor_C",
				category: CollectibleCategoryEnum.GroundItem,
			},
		])(
			"SHOULD put $className in the category $category",
			({ className, category }) => {
				expect(
					itemPickupsDtoToFmMapper([buildPickup(className)])[0]?.category,
				).toBe(category);
			},
		);

		it("SHOULD convert the location to meters", () => {
			expect(
				itemPickupsDtoToFmMapper([buildPickup("Desc_Nut_C")])[0]?.location,
			).toStrictEqual({ x: 1, y: -2, z: 3 });
		});
	});

	describe("left out items", () => {
		it("SHOULD drop a bush WHEN it is already harvested", () => {
			expect(itemPickupsDtoToFmMapper([buildPickup("", 0)])).toStrictEqual([]);
		});

		it("SHOULD drop the FICSMAS gifts", () => {
			expect(
				itemPickupsDtoToFmMapper([buildPickup("Desc_Gift_C")]),
			).toStrictEqual([]);
		});
	});
});
