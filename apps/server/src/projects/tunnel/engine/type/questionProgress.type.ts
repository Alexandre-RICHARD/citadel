import type { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

// Où en est une question tirée. answeredByTeamId : l'équipe qui l'a réussie ; validatedByTeamId : celle qui l'a
// encaissée (pas forcément la même : c'est la remise en jeu). attemptCount : le nombre de fois où elle a été affichée
export type QuestionProgress = {
	state: QuestionStateEnum;
	pointsAwarded: number | null;
	answeredByTeamId: number | null;
	validatedByTeamId: number | null;
	attemptCount: number;
};
