// Les options d'une partie, fixées en brouillon. firstTierPercent : le premier palier, en pourcentage de la moyenne
// de points par équipe
export type GameSettingsDto = {
	timerEnabled: boolean;
	maxQuestionsPerTheme: number;
	excludeUsedQuestions: boolean;
	isTest: boolean;
	firstTierPercent: number;
};
