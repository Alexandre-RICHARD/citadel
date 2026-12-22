import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { beforeEach, describe, expect, it } from "vitest";

import { joinGuard } from "./joinGuard.ts";

const IP = "192.168.1.20";
const MINUTE = 60_000;

function fail(deviceKey: string, times: number, now = 0): void {
	for (let index = 0; index < times; index += 1)
		joinGuard.recordFailure(deviceKey, IP, now);
}

function expectBlocked(act: () => void): void {
	expect(act).toThrow(
		expect.objectContaining({
			code: TunnelErrorCodeEnum.JOIN_BLOCKED,
		}) as Error,
	);
}

describe("joinGuard.ts", () => {
	beforeEach(() => {
		joinGuard.clear();
	});

	describe("device limit", () => {
		it("SHOULD let the device try again WHEN it has 14 wrong codes", () => {
			fail("phone", 14);

			expect(() => joinGuard.assertNotBlocked("phone", IP, 0)).not.toThrow();
		});

		it("SHOULD block the device for 5 minutes WHEN it reaches 15 wrong codes", () => {
			fail("phone", 15);

			expectBlocked(() => joinGuard.assertNotBlocked("phone", IP, 4 * MINUTE));
			expect(() =>
				joinGuard.assertNotBlocked("phone", IP, 5 * MINUTE + 1),
			).not.toThrow();
		});

		it("SHOULD leave other devices free WHEN one device is blocked", () => {
			fail("phone", 15);

			expect(() => joinGuard.assertNotBlocked("tv", IP, 0)).not.toThrow();
		});

		it("SHOULD forget the wrong codes WHEN 5 minutes pass without any", () => {
			fail("phone", 14);
			fail("phone", 1, 6 * MINUTE);

			expect(() =>
				joinGuard.assertNotBlocked("phone", IP, 6 * MINUTE),
			).not.toThrow();
		});
	});

	describe("address limit and joined devices", () => {
		it("SHOULD block the whole address WHEN it reaches 100 wrong codes", () => {
			for (let index = 0; index < 10; index += 1) fail(`robot-${index}`, 10);

			expectBlocked(() => joinGuard.assertNotBlocked("newcomer", IP, 0));
		});

		it("SHOULD remember a device WHEN it has joined a game", () => {
			joinGuard.recordJoin("tv", 7);

			expect(joinGuard.hasJoined("tv", 7)).toBe(true);
			expect(joinGuard.hasJoined("tv", 8)).toBe(false);
		});
	});
});
