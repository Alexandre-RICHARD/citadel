// Le chrono d'une question. endsAt : l'heure de fin, pauses et temps ajouté compris ; l'écran en déduit le temps
// restant avec son propre décalage d'horloge. pausedRemainingMs : le temps restant figé, tant que le chrono est en
// pause (endsAt n'a alors pas de sens). durationSeconds : la durée totale, temps ajouté compris, pour la barre
export type QuestionTimerDto = {
	endsAt: string;
	durationSeconds: number;
	pausedRemainingMs: number | null;
};
