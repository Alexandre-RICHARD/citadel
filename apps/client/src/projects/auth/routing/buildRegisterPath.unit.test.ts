import { describe, expect, it } from "vitest";

import { buildRegisterPath } from "./buildRegisterPath";

describe("buildRegisterPath.ts", () => {
	describe("redirect", () => {
		it("SHOULD keep the requested page, its query and its fragment, encoded", () => {
			expect(buildRegisterPath("/tunnel?page=2#top")).toBe(
				"/auth/register?redirect=%2Ftunnel%3Fpage%3D2%23top",
			);
		});
	});
});
