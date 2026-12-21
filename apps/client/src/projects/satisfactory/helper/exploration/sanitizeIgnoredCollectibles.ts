import { getIsRecord } from "@citadel/common/src/universal/value/getIsRecord";

import type { IgnoredCollectible } from "./ignoredCollectible.type";

export function sanitizeIgnoredCollectibles(
	stored: unknown,
): IgnoredCollectible[] {
	if (!Array.isArray(stored)) return [];
	return stored.flatMap((item: unknown) =>
		getIsRecord(item) &&
		typeof item.id === "string" &&
		typeof item.name === "string"
			? [{ id: item.id, name: item.name }]
			: [],
	);
}
