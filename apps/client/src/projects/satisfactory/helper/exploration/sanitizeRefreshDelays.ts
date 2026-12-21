import { clamp } from "@citadel/common/src/universal/number/clamp";
import { getIsRecord } from "@citadel/common/src/universal/value/getIsRecord";

import { REFRESH_DELAY_LIMITS } from "./refreshDelayLimits";
import type { RefreshDelays } from "./refreshDelays.type";

function sanitizeDelay(stored: unknown, key: keyof RefreshDelays): number {
	const { min, max, default: defaultDelay } = REFRESH_DELAY_LIMITS[key];
	return typeof stored === "number" ? clamp(stored, min, max) : defaultDelay;
}

export function sanitizeRefreshDelays(stored: unknown): RefreshDelays {
	const delays = getIsRecord(stored) ? stored : {};
	return {
		player: sanitizeDelay(delays.player, "player"),
		collectibles: sanitizeDelay(delays.collectibles, "collectibles"),
	};
}
