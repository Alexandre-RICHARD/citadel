import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { describe, expect, it } from "vitest";

import { fromGameSummaryListDtoToGameSummaryListFm } from "./fromGameSummaryListDtoToGameSummaryListFm";

function buildSummary(id: number, createdAt: string) {
	return {
		id,
		name: `Partie ${id}`,
		code: "ABCD2345",
		status: GameStatusEnum.DRAFT,
		recapToken: null,
		isTest: false,
		themeCount: 0,
		teamCount: 0,
		createdAt,
		startedAt: null,
	};
}

describe("fromGameSummaryListDtoToGameSummaryListFm.ts", () => {
	describe("mapping", () => {
		it("SHOULD give an empty list WHEN the server answers 204", () => {
			expect(fromGameSummaryListDtoToGameSummaryListFm(null)).toEqual([]);
		});

		it("SHOULD put the newest game first WHEN several games exist", () => {
			const games = fromGameSummaryListDtoToGameSummaryListFm([
				buildSummary(1, "2026-12-01T10:00:00.000Z"),
				buildSummary(2, "2026-12-20T10:00:00.000Z"),
			]);

			expect(games.map(({ id }) => id)).toEqual([2, 1]);
			expect(games[0]?.createdAt).toBeInstanceOf(Date);
		});
	});
});
