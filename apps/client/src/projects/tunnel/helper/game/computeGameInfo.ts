import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";

import { rankTeams } from "./rankTeams";

type InfoTheme = {
	isCompleted: boolean;
	questions: readonly { state: QuestionStateEnum; attemptCount: number }[];
};

type InfoTeam = { name: string; score: number; playOrder: number };

type GameInfo = {
	remainingQuestions: number;
	completedThemes: number;
	untouchedThemes: number;
	// Toutes les équipes à égalité en tête ; vide sans équipe
	leaderNames: string[];
};

/**
 * Les chiffres du panneau « i » : les questions qui restent à valider, les thèmes terminés, ceux que personne n'a
 * encore ouverts (aucune question affichée), et l'équipe en tête
 */
export function computeGameInfo(
	themes: readonly InfoTheme[],
	teams: readonly InfoTeam[],
): GameInfo {
	const ranked = rankTeams(teams);
	return {
		remainingQuestions: themes
			.flatMap(({ questions }) => questions)
			.filter(({ state }) => state !== QuestionStateEnum.VALIDATED).length,
		completedThemes: themes.filter(({ isCompleted }) => isCompleted).length,
		untouchedThemes: themes.filter(({ questions }) =>
			questions.every(({ attemptCount }) => attemptCount === 0),
		).length,
		leaderNames: ranked
			.filter(({ rank }) => rank === 1)
			.map(({ name }) => name),
	};
}
