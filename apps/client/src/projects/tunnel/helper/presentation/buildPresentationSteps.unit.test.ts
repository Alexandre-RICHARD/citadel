import { describe, expect, it } from "vitest";

import { buildPresentationSteps } from "./buildPresentationSteps";

describe("buildPresentationSteps.ts", () => {
	describe("Order of the steps", () => {
		it("SHOULD follow the play order, then gather all the teams", () => {
			expect(
				buildPresentationSteps([
					{ id: 7, playOrder: 2 },
					{ id: 9, playOrder: 1 },
				]),
			).toEqual([{ teamId: 9 }, { teamId: 7 }, { teamId: null }]);
		});
	});
});
