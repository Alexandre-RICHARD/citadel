import { describe, expect, it } from "vitest";

import { sanitizeRefreshDelays } from "./sanitizeRefreshDelays";

describe("sanitizeRefreshDelays.ts", () => {
	describe("stored value", () => {
		it("SHOULD give the default delays WHEN nothing is stored", () => {
			expect(sanitizeRefreshDelays(undefined)).toStrictEqual({
				player: 200,
				collectibles: 3000,
			});
		});

		it("SHOULD bring the delays back within the limits", () => {
			expect(
				sanitizeRefreshDelays({ player: 0, collectibles: 90_000 }),
			).toStrictEqual({ player: 25, collectibles: 30_000 });
		});
	});
});
