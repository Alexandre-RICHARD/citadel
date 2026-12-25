import { describe, expect, it } from "vitest";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { sanitizeHiddenCategories } from "./sanitizeHiddenCategories";

describe("sanitizeHiddenCategories.ts", () => {
	describe("stored value", () => {
		it("SHOULD be empty WHEN nothing valid is stored", () => {
			expect(sanitizeHiddenCategories(undefined)).toStrictEqual([]);
		});

		it("SHOULD keep only the known categories, once each", () => {
			expect(
				sanitizeHiddenCategories([
					CollectibleCategoryEnum.Enemy,
					"Unknown",
					CollectibleCategoryEnum.Enemy,
					null,
				]),
			).toStrictEqual([CollectibleCategoryEnum.Enemy]);
		});
	});
});
