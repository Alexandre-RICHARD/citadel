import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";
import type { SceneEnum } from "../../enum/scene.enum.ts";
import type { VerdictEnum } from "../../enum/verdict.enum.ts";

type QuestionTimer = { shownAt: string; durationSeconds: number };

type StolenPoints = { teamId: number; points: number };

type Banked = { points: number; score: number; stolen: StolenPoints[] };

// La scène en cours et ce qu'elle seule a le droit de montrer : l'énoncé n'existe que dans QUESTION et
// CORRECT_ANSWER, la réponse que dans CORRECT_ANSWER. pointsAtStake : la cagnotte plus les points de la question.
// nextDifficulty : le niveau de la question suivante, vide si le thème vient de se terminer ; bank : ce que l'équipe a
// alors encaissé d'office
export type PublicSceneDto =
	| { type: SceneEnum.LOBBY }
	| { type: SceneEnum.RULES }
	| { type: SceneEnum.BOARD }
	| { type: SceneEnum.RANKING }
	| {
			type: SceneEnum.THEME_CHOSEN;
			themeId: number;
			teamId: number;
			difficulty: DifficultyEnum;
			attempt: number;
			pot: number;
	  }
	| {
			type: SceneEnum.QUESTION;
			themeId: number;
			teamId: number;
			difficulty: DifficultyEnum;
			attempt: number;
			points: number;
			pointsAtStake: number;
			statement: string;
			timer: QuestionTimer | null;
	  }
	| {
			type: SceneEnum.CORRECT_ANSWER;
			themeId: number;
			teamId: number;
			verdict: VerdictEnum;
			pointsAwarded: number;
			statement: string;
			answer: string;
			explanation: string | null;
			pot: number;
			nextDifficulty: DifficultyEnum | null;
			bank: Banked | null;
	  }
	| {
			type: SceneEnum.WRONG_ANSWER;
			themeId: number;
			teamId: number;
			pot: number;
	  }
	| {
			type: SceneEnum.BANKED;
			themeId: number;
			teamId: number;
			bank: Banked;
	  }
	| { type: SceneEnum.VICTORY; winnerTeamIds: number[] };
