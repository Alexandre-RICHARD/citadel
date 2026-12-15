import { describe, expect, it } from "vitest";

import type { PlatformFm } from "../../api/model/platformFm.type";
import { completeVersionPlatform } from "./completeVersionPlatform";

function buildPlatform(
	id: number,
	parentPlatformId: number | null = null,
): PlatformFm {
	return {
		id,
		shortName: String(id),
		technicalName: String(id),
		parentPlatformId,
		subPlatformType: null,
	};
}

const PS4 = buildPlatform(48);
const PC = buildPlatform(6);
const STEAM = buildPlatform(-3, PC.id);
const EPIC = buildPlatform(-4, PC.id);
const PC_VERSION = { id: 1, platformOptions: [PC, STEAM, EPIC] };
const PS4_VERSION = { id: 2, platformOptions: [PS4] };
const NOTHING = { versionId: null, platformId: null };

describe("completeVersionPlatform.ts", () => {
	describe("single possibility", () => {
		it("SHOULD choose the only version and its only platform, without a sub-platform", () => {
			expect(completeVersionPlatform([PC_VERSION], [], NOTHING)).toStrictEqual({
				versionId: PC_VERSION.id,
				platformId: PC.id,
			});
		});

		it("SHOULD choose the only version not played yet on every platform", () => {
			const taken = [{ versionId: PS4_VERSION.id, platformId: PS4.id }];

			expect(
				completeVersionPlatform([PC_VERSION, PS4_VERSION], taken, NOTHING),
			).toStrictEqual({ versionId: PC_VERSION.id, platformId: PC.id });
		});

		it("SHOULD choose the only sub-platform left WHEN its platform is already played", () => {
			const taken = [
				{ versionId: PC_VERSION.id, platformId: PC.id },
				{ versionId: PC_VERSION.id, platformId: EPIC.id },
			];

			expect(
				completeVersionPlatform([PC_VERSION], taken, {
					versionId: PC_VERSION.id,
					platformId: PC.id,
				}),
			).toStrictEqual({ versionId: PC_VERSION.id, platformId: STEAM.id });
		});
	});

	describe("several possibilities", () => {
		it("SHOULD choose no version WHEN two can be played", () => {
			expect(
				completeVersionPlatform([PC_VERSION, PS4_VERSION], [], NOTHING),
			).toStrictEqual(NOTHING);
		});

		it("SHOULD choose no platform WHEN the version has two", () => {
			const version = { id: 3, platformOptions: [PC, PS4] };

			expect(completeVersionPlatform([version], [], NOTHING)).toStrictEqual({
				versionId: version.id,
				platformId: null,
			});
		});
	});

	describe("choice already made", () => {
		it("SHOULD keep the chosen version and platform", () => {
			const chosen = { versionId: PC_VERSION.id, platformId: STEAM.id };

			expect(
				completeVersionPlatform([PC_VERSION, PS4_VERSION], [], chosen),
			).toStrictEqual(chosen);
		});
	});
});
