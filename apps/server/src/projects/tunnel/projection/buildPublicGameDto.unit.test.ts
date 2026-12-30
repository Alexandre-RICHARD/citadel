import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { describe, expect, it } from "vitest";

import { buildGameAggregate } from "../../../testUtils/unit/tunnel/buildGameAggregate.ts";
import { playGameActions } from "../../../testUtils/unit/tunnel/playGameActions.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { replayGame } from "../engine/replayGame.ts";
import { buildPublicGameDto } from "./buildPublicGameDto.ts";

const NOW = new Date("2026-12-31T22:00:00Z");

function project(actions: GameActionBean[]) {
	const game: GameAggregateBean = playGameActions(
		buildGameAggregate({ themes: [[1, 2, 3]], teamCount: 2 }),
		actions,
		NOW,
	);
	const dto = buildPublicGameDto(game, replayGame(game), NOW);
	return { dto, serialized: JSON.stringify(dto) };
}

const choose: GameActionBean = {
	type: GameActionEnum.CHOOSE_THEME,
	gameThemeId: 100,
};
const show: GameActionBean = { type: GameActionEnum.SHOW_QUESTION };

describe("buildPublicGameDto.ts", () => {
	describe("stats", () => {
		it("SHOULD keep the stats for the end WHEN the result is not locked yet", () => {
			expect(project([choose, show]).dto.stats).toBeNull();
		});

		it("SHOULD send the stats without the question nobody found WHEN the result is locked", () => {
			const { dto, serialized } = project([
				choose,
				show,
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.WRONG },
				{ type: GameActionEnum.FINISH_GAME },
				{ type: GameActionEnum.LOCK_RESULT },
			]);

			expect(dto.stats?.figures.turnCount).toBe(1);
			expect(serialized).not.toContain("Réponse 101");
		});
	});

	describe("anti-cheat", () => {
		it("SHOULD send neither statement nor answer WHEN a theme is chosen but its question not shown", () => {
			const { serialized } = project([choose]);

			expect(serialized).not.toContain("Énoncé 101");
			expect(serialized).not.toContain("Réponse 101");
		});

		it("SHOULD send the statement but never the answer WHEN the question is shown", () => {
			const { dto, serialized } = project([choose, show]);

			expect(dto.scene).toMatchObject({
				type: SceneEnum.QUESTION,
				statement: "Énoncé 101",
			});
			expect(serialized).not.toContain("Réponse 101");
		});

		it("SHOULD hide the statement and the answer WHEN the answer is judged wrong", () => {
			const { serialized } = project([
				choose,
				show,
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.WRONG },
			]);

			expect(serialized).not.toContain("Énoncé 101");
			expect(serialized).not.toContain("Réponse 101");
		});

		it("SHOULD keep a pending question readable but hide the failed one WHEN the streak ends on a mistake", () => {
			const { dto, serialized } = project([
				choose,
				show,
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
				{ type: GameActionEnum.CONTINUE_STREAK },
				show,
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.WRONG },
			]);

			expect(dto.themes[0]?.questions[0]).toMatchObject({
				statement: "Énoncé 101",
				answer: "Réponse 101",
				answeredByTeamId: 1,
				validatedByTeamId: null,
			});
			expect(serialized).not.toContain("Énoncé 102");
			expect(serialized).not.toContain("Réponse 102");
			expect(serialized).not.toContain("questionId");
		});

		it("SHOULD reveal a question for good WHEN it is validated", () => {
			const { dto } = project([
				choose,
				show,
				{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT },
				{ type: GameActionEnum.BANK_STREAK },
			]);

			expect(dto.themes[0]?.questions[0]).toMatchObject({
				statement: "Énoncé 101",
				answer: "Réponse 101",
				validatedByTeamId: 1,
			});
		});

		it("SHOULD never expose the level of the questions to come WHEN projecting the board", () => {
			const { dto } = project([]);

			expect(dto.themes[0]?.questions[0]).not.toHaveProperty("difficulty");
		});
	});
});
