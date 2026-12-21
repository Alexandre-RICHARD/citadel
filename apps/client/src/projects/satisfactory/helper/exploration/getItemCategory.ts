import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";

const CATEGORY_BY_ITEM_CLASS_NAME: Partial<
	Record<string, CollectibleCategoryEnum>
> = {
	Desc_HardDrive_C: CollectibleCategoryEnum.HardDrive,
	Desc_WAT2_C: CollectibleCategoryEnum.MercerSphere,
	Desc_WAT1_C: CollectibleCategoryEnum.Somersloop,
	Desc_Crystal_C: CollectibleCategoryEnum.PowerSlug,
	Desc_Crystal_mk2_C: CollectibleCategoryEnum.PowerSlug,
	Desc_Crystal_mk3_C: CollectibleCategoryEnum.PowerSlug,
	Desc_HogParts_C: CollectibleCategoryEnum.AlienRemains,
	Desc_SpitterParts_C: CollectibleCategoryEnum.AlienRemains,
	Desc_StingerParts_C: CollectibleCategoryEnum.AlienRemains,
	Desc_HatcherParts_C: CollectibleCategoryEnum.AlienRemains,
	Desc_Nut_C: CollectibleCategoryEnum.Foraging,
	Desc_Berry_C: CollectibleCategoryEnum.Foraging,
	Desc_Shroom_C: CollectibleCategoryEnum.Foraging,
};

// Tout ce qui n'a pas sa propre catégorie est un objet qui traîne
export function getItemCategory(
	itemClassName: string,
): CollectibleCategoryEnum {
	return (
		CATEGORY_BY_ITEM_CLASS_NAME[itemClassName] ??
		CollectibleCategoryEnum.GroundItem
	);
}
