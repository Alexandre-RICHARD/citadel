import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";
import type { SceneEnum } from "../../enum/scene.enum.ts";
import type { VerdictEnum } from "../../enum/verdict.enum.ts";
import type { QuestionTimerDto } from "../game/questionTimerDto.type.ts";

type StolenPoints = { teamId: number; points: number };

type Banked = { points: number; score: number; stolen: StolenPoints[] };

// La scène en cours et ce qu'elle seule a le droit de montrer : l'énoncé n'existe que dans QUESTION et
// CORRECT_ANSWER, la réponse que dans CORRECT_ANSWER. pointsAtStake : la cagnotte plus les points de la question.
// nextDifficulty : le niveau de la question suivante, vide si le thème vient de se terminer ; bank : ce que l'équipe a
// alors encaissé d'office. QUESTION_CANCELLED : l'équipe choisit de jouer la question suivante (nextDifficulty) ou de
// se retirer, en encaissant si elle a déjà réussi une question pendant ce tour (canBank). TIER_REACHED : le menu d'un
// palier, la partie en pause ; teamId est l'équipe en tête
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
			timer: QuestionTimerDto | null;
	  }
	| {
			type: SceneEnum.CORRECT_ANSWER;
			themeId: number;
			teamId: number;
			difficulty: DifficultyEnum;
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
			difficulty: DifficultyEnum;
			pot: number;
	  }
	| {
			type: SceneEnum.BANKED;
			themeId: number;
			teamId: number;
			bank: Banked;
	  }
	| {
			type: SceneEnum.QUESTION_CANCELLED;
			themeId: number;
			teamId: number;
			pot: number;
			nextDifficulty: DifficultyEnum;
			canBank: boolean;
	  }
	| {
			type: SceneEnum.TIER_REACHED;
			tierIndex: number;
			percent: number;
			target: number;
			teamId: number;
	  }
	| { type: SceneEnum.PAUSE }
	| { type: SceneEnum.VICTORY; winnerTeamIds: number[] };
