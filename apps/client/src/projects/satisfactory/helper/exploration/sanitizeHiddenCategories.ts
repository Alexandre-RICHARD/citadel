import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";

function getIsCategory(value: unknown): value is CollectibleCategoryEnum {
	return Object.values<unknown>(CollectibleCategoryEnum).includes(value);
}

export function sanitizeHiddenCategories(
	stored: unknown,
): CollectibleCategoryEnum[] {
	if (!Array.isArray(stored)) return [];
	return [...new Set(stored.filter(getIsCategory))];
}
