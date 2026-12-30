import { afterEach, describe, expect, it, vi } from "vitest";

import { getDeviceId } from "./getDeviceId";

describe("getDeviceId.ts", () => {
	afterEach(() => {
		localStorage.clear();
		vi.unstubAllGlobals();
	});

	describe("device identifier", () => {
		it("SHOULD create an identifier WHEN crypto.randomUUID is unavailable, as over plain http", () => {
			vi.stubGlobal("crypto", {
				getRandomValues: crypto.getRandomValues.bind(crypto),
			});

			expect(getDeviceId()).toMatch(/^[0-9a-f]{32}$/);
		});

		it("SHOULD return the same identifier WHEN called again", () => {
			expect(getDeviceId()).toBe(getDeviceId());
		});
	});
});
