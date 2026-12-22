import { describe, expect, it } from "vitest";

import { toLocalTime } from "./toLocalTime";

describe("toLocalTime.ts", () => {
	describe("clock offset", () => {
		it("SHOULD shift a server time by the clock gap WHEN the screen clock is behind", () => {
			const serverNow = "2026-12-31T22:00:10.000Z";
			const receivedAtMs = Date.parse("2026-12-31T22:00:07.000Z");

			const local = toLocalTime(
				"2026-12-31T22:00:05.000Z",
				serverNow,
				receivedAtMs,
			);

			expect(new Date(local).toISOString()).toBe("2026-12-31T22:00:02.000Z");
		});
	});
});
