import { describe, expect, it } from "vitest";

import { creaturesDtoToFmMapper } from "./creaturesDtoToFmMapper";

function buildCreature(className: string, state = "CS_Default") {
	return {
		ID: "creature-1",
		ClassName: className,
		State: state,
		location: { x: 0, y: 0, z: 0 },
	};
}

describe("creaturesDtoToFmMapper.ts", () => {
	describe("enemies", () => {
		it.each([
			{ className: "Char_Hog_C", name: "Sanglier extraterrestre" },
			{ className: "Char_AlphaStinger_C", name: "Dardeuse" },
			{ className: "Char_CrabHatcher_C", name: "Écloseur" },
		])("SHOULD keep $className", ({ className, name }) => {
			expect(creaturesDtoToFmMapper([buildCreature(className)])[0]?.name).toBe(
				name,
			);
		});

		it("SHOULD tell WHEN the enemy is fighting", () => {
			expect(
				creaturesDtoToFmMapper([buildCreature("Char_Hog_C", "CS_Fight")])[0]
					?.detail,
			).toBe("En combat");
		});
	});

	describe("harmless creatures", () => {
		it.each([
			"Char_NonFlyingBird_C",
			"Char_SpaceGiraffe_C",
			"Char_SpaceRabbit_C",
		])("SHOULD leave out %s", (className) => {
			expect(creaturesDtoToFmMapper([buildCreature(className)])).toStrictEqual(
				[],
			);
		});
	});
});
