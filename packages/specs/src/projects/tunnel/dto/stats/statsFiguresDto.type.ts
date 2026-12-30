// La partie en chiffres. durationMs : du lancement à la fin, pauses comprises
export type StatsFiguresDto = {
	durationMs: number | null;
	turnCount: number;
	playedQuestionCount: number;
	questionCount: number;
	stolenPoints: number;
};
