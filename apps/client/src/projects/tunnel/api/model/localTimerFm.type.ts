// Un chrono ramené à l'horloge de l'écran. pausedRemainingMs : le temps restant figé pendant une pause, sinon vide
export type LocalTimerFm = {
	endsAtMs: number;
	durationSeconds: number;
	pausedRemainingMs: number | null;
};
