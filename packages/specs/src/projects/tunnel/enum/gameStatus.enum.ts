// Le cycle de vie d'une partie : préparée, jouée (éventuellement en pause), terminée (ajustements encore possibles),
// résultat verrouillé, puis clôturée (lecture seule pour tous)
export enum GameStatusEnum {
	DRAFT = "draft",
	RUNNING = "running",
	PAUSED = "paused",
	FINISHED = "finished",
	LOCKED = "locked",
	CLOSED = "closed",
}
