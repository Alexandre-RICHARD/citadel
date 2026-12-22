// À jouer : personne ne l'a réussie (une question ratée le reste). En suspens : réussie, points pas encore encaissés.
// Validée : ses points appartiennent à une équipe
export enum QuestionStateEnum {
	TO_PLAY = "to_play",
	PENDING = "pending",
	VALIDATED = "validated",
}
