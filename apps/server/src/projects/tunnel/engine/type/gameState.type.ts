import type { ScoreAdjustmentDto } from "@citadel/specs/src/projects/tunnel/dto/team/scoreAdjustmentDto.type.ts";
import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import type { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";

import type { EngineScene } from "./engineScene.type.ts";
import type { QuestionProgress } from "./questionProgress.type.ts";

// L'état d'une partie, recalculé en rejouant son journal. Rien de tout cela n'est stocké.
// phase : vide en brouillon. turnThemeId et turnQuestionId : le thème choisi par l'équipe active et sa question en
// cours. wrongForbidden : voir HostPlayDto. questions et adjustments : indexés par id de question et d'équipe
export type GameState = {
	status: GameStatusEnum;
	phase: TurnPhaseEnum | null;
	activeTeamId: number | null;
	turnNumber: number;
	turnThemeId: number | null;
	turnQuestionId: number | null;
	shownAt: Date | null;
	wrongForbidden: boolean;
	successCount: number;
	questions: Map<number, QuestionProgress>;
	adjustments: Map<number, ScoreAdjustmentDto[]>;
	scene: EngineScene;
	winnerTeamIds: number[] | null;
};
