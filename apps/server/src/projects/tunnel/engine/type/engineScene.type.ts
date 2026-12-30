import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import type { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { BankResult } from "./bankResult.type.ts";

// La scène telle que la retient le moteur : des références (thème, équipe, question), que la projection publique
// transforme en données à montrer
export type EngineScene =
	| { type: SceneEnum.LOBBY }
	| { type: SceneEnum.RULES }
	| { type: SceneEnum.BOARD }
	| { type: SceneEnum.RANKING }
	| {
			type: SceneEnum.THEME_CHOSEN;
			themeId: number;
			teamId: number;
			questionId: number;
	  }
	| {
			type: SceneEnum.QUESTION;
			themeId: number;
			teamId: number;
			questionId: number;
	  }
	| {
			type: SceneEnum.CORRECT_ANSWER;
			themeId: number;
			teamId: number;
			questionId: number;
			verdict: VerdictEnum;
			pointsAwarded: number;
			nextQuestionId: number | null;
			bank: BankResult | null;
	  }
	| {
			type: SceneEnum.WRONG_ANSWER;
			themeId: number;
			teamId: number;
			questionId: number;
	  }
	| {
			type: SceneEnum.QUESTION_CANCELLED;
			themeId: number;
			teamId: number;
			nextQuestionId: number;
	  }
	| { type: SceneEnum.TIER_REACHED; tierIndex: number; teamId: number }
	| { type: SceneEnum.PAUSE }
	| {
			type: SceneEnum.BANKED;
			themeId: number;
			teamId: number;
			bank: BankResult;
	  }
	| { type: SceneEnum.VICTORY; winnerTeamIds: number[] };
