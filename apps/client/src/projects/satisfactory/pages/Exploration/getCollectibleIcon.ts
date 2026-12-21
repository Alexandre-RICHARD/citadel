import purplePowerSlugIcon from "../../assets/exploration/purplePowerSlug.png";
import yellowPowerSlugIcon from "../../assets/exploration/yellowPowerSlug.png";
import type { Collectible } from "../../type/collectible.type";
import { COLLECTIBLE_CATEGORIES } from "./collectibleCategories";

// La couleur d'une limace dit combien d'éclats elle donne : elle se voit sans lire le nom
const ICON_BY_ITEM_CLASS_NAME: Partial<Record<string, string>> = {
	Desc_Crystal_mk2_C: yellowPowerSlugIcon,
	Desc_Crystal_mk3_C: purplePowerSlugIcon,
};

export function getCollectibleIcon({
	category,
	itemClassName = "",
}: Collectible): string {
	return (
		ICON_BY_ITEM_CLASS_NAME[itemClassName] ??
		COLLECTIBLE_CATEGORIES[category].icon
	);
}
