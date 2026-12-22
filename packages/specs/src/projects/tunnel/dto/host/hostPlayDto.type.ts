import type { TurnPhaseEnum } from "../../enum/turnPhase.enum.ts";
import type { QuestionTimerDto } from "../game/questionTimerDto.type.ts";

// Le tour en cours, une fois la partie lancée. themeId et questionId : le thème choisi et sa question en cours.
// timer : le chrono de la question affichée (vide sans chrono ou avant l'affichage). wrongForbidden : un « Juste » vient d'être annulé
// alors que la réponse s'est affichée ; toute la salle l'a lue, juger « Faux » n'aurait plus de sens.
// successCount : les bonnes réponses de l'équipe pendant ce tour
export type HostPlayDto = {
	phase: TurnPhaseEnum;
	activeTeamId: number | null;
	themeId: number | null;
	questionId: number | null;
	timer: QuestionTimerDto | null;
	wrongForbidden: boolean;
	successCount: number;
	turnNumber: number;
};
