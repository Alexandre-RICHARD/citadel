import type { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import type { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

// Le type d'un événement et son contenu, tel qu'il est rangé en JSON dans tunnel_game_event.payload
export type GameEventPayloadBean =
	| {
			type: GameEventTypeEnum.THEME_CHOSEN;
			payload: { teamId: number; themeId: number };
	  }
	| {
			type: GameEventTypeEnum.QUESTION_SHOWN;
			payload: { questionId: number };
	  }
	| {
			type: GameEventTypeEnum.ANSWER_JUDGED;
			payload: {
				teamId: number;
				questionId: number;
				verdict: VerdictEnum;
				points: number;
			};
	  }
	| {
			type: GameEventTypeEnum.STREAK_CONTINUED;
			payload: { teamId: number };
	  }
	| {
			type: GameEventTypeEnum.STREAK_BANKED;
			payload: { teamId: number; themeId: number };
	  }
	| {
			type: GameEventTypeEnum.QUESTION_CANCELLED;
			payload: {
				teamId: number;
				themeId: number;
				questionId: number;
				replacementId: number | null;
			};
	  }
	| {
			type: GameEventTypeEnum.TURN_WITHDRAWN;
			payload: { teamId: number; themeId: number };
	  }
	| {
			type: GameEventTypeEnum.TURN_PASSED;
			payload: { teamId: number };
	  }
	| {
			type: GameEventTypeEnum.TEAM_PAUSED | GameEventTypeEnum.TEAM_RESUMED;
			payload: { teamId: number };
	  }
	| {
			type:
				| GameEventTypeEnum.TIMER_PAUSED
				| GameEventTypeEnum.TIMER_RESUMED
				| GameEventTypeEnum.GAME_PAUSED
				| GameEventTypeEnum.GAME_RESUMED;
			payload: Record<string, never>;
	  }
	| {
			type: GameEventTypeEnum.TIMER_EXTENDED;
			payload: { seconds: number };
	  }
	| {
			type: GameEventTypeEnum.TIER_CONTINUED;
			payload: { tierIndex: number };
	  }
	| {
			type: GameEventTypeEnum.SCORE_ADJUSTED;
			payload: { teamId: number; points: number; reason: string };
	  }
	| {
			type: GameEventTypeEnum.SCENE_CHANGED;
			payload: { scene: SceneEnum | null };
	  }
	| {
			type: GameEventTypeEnum.GAME_FINISHED;
			payload: Record<string, never>;
	  }
	| {
			type: GameEventTypeEnum.RESULT_LOCKED;
			payload: { winnerTeamIds: number[] };
	  }
	| {
			type: GameEventTypeEnum.FREE_PLAY_STARTED;
			payload: Record<string, never>;
	  }
	| { type: GameEventTypeEnum.GAME_CLOSED; payload: Record<string, never> }
	| {
			type: GameEventTypeEnum.ACTION_UNDONE;
			payload: { targetSeq: number };
	  };
