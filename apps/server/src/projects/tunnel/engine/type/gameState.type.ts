import type { ScoreAdjustmentDto } from "@citadel/specs/src/projects/tunnel/dto/team/scoreAdjustmentDto.type.ts";
import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import type { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";

import type { GameQuestionBean } from "../../bean/game/gameQuestionBean.type.ts";
import type { EngineScene } from "./engineScene.type.ts";
import type { QuestionProgress } from "./questionProgress.type.ts";
import type { QuestionTimer } from "./questionTimer.type.ts";

// L'état d'une partie, recalculé en rejouant son journal. Rien de tout cela n'est stocké.
// phase : vide en brouillon. turnThemeId et turnQuestionId : le thème choisi par l'équipe active et sa question en
// cours (pendant DECIDING, celle qui vient d'être jugée). wrongForbidden : voir HostPlayDto. questions et
// adjustments : indexés par id de question et d'équipe. themeQuestions : les questions en jeu de chaque thème, dans
// l'ordre ; une question annulée en sort, sa remplaçante prend sa place. reserves : ce qui reste de chaque réserve.
// tierIndex : le prochain palier à atteindre ; reachedTier : le palier dont le menu est ouvert. pausedScene : la scène
// à rétablir après une pause manuelle, ou après un palier atteint en plein tour par un ajustement (vide sinon). coveredScene : la scène du jeu que les règles, le
// plateau ou le classement recouvrent, à retrouver ensuite. freePlay : le hors compétition a été ouvert.
// officialScores : les scores figés au verrouillage, par équipe (vide avant) ; plus rien ne les change ensuite
export type GameState = {
	status: GameStatusEnum;
	phase: TurnPhaseEnum | null;
	activeTeamId: number | null;
	turnNumber: number;
	turnThemeId: number | null;
	turnQuestionId: number | null;
	timer: QuestionTimer | null;
	wrongForbidden: boolean;
	successCount: number;
	questions: Map<number, QuestionProgress>;
	themeQuestions: Map<number, GameQuestionBean[]>;
	reserves: Map<number, GameQuestionBean[]>;
	adjustments: Map<number, ScoreAdjustmentDto[]>;
	pausedTeamIds: Set<number>;
	tierIndex: number;
	reachedTier: number | null;
	pausedScene: EngineScene | null;
	coveredScene: EngineScene | null;
	scene: EngineScene;
	winnerTeamIds: number[] | null;
	freePlay: boolean;
	officialScores: Map<number, number> | null;
};
