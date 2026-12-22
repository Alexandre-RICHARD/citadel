// Le chrono de la question affichée, tel que le journal le décrit. pausedAt : en pause depuis ; pausedMs : le temps
// déjà passé en pause ; extraSeconds : le temps ajouté par le présentateur
export type QuestionTimer = {
	shownAt: Date;
	durationSeconds: number;
	pausedAt: Date | null;
	pausedMs: number;
	extraSeconds: number;
};
