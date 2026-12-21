import type { DropPodDto } from "@citadel/specs/src/projects/satisfactory/dto/dropPodDto.type";
import { describe, expect, it } from "vitest";

import { dropPodsDtoToFmMapper } from "./dropPodsDtoToFmMapper";

const POD: DropPodDto = {
	ID: "pod-1",
	location: { x: 0, y: 0, z: 0 },
	Opened: false,
	Looted: false,
	RequiredItem: { Name: "N/A", ClassName: "", Amount: 0 },
	RequiredPower: 0,
};
const ROTORS = { Name: "Rotor", ClassName: "Desc_Rotor_C", Amount: 4 };

function getRequirement(pod: Partial<DropPodDto>): string | undefined {
	return dropPodsDtoToFmMapper([{ ...POD, ...pod }])[0]?.detail;
}

describe("dropPodsDtoToFmMapper.ts", () => {
	describe("requirement", () => {
		it("SHOULD be undefined WHEN the pod opens freely", () => {
			expect(getRequirement({})).toBeUndefined();
		});

		it("SHOULD give the power and the item WHEN the pod has both", () => {
			expect(getRequirement({ RequiredPower: 120, RequiredItem: ROTORS })).toBe(
				"120 MW + 4 × Rotor",
			);
		});

		it("SHOULD be undefined WHEN the pod is already open", () => {
			expect(getRequirement({ Opened: true, RequiredPower: 120 })).toBe(
				undefined,
			);
		});
	});

	describe("looted pods", () => {
		it("SHOULD be left out", () => {
			expect(dropPodsDtoToFmMapper([{ ...POD, Looted: true }])).toStrictEqual(
				[],
			);
		});
	});
});
