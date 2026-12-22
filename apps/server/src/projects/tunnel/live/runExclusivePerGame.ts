// La file de chaque partie : la promesse de sa dernière action en cours
const queues = new Map<number, Promise<unknown>>();

/**
 * Les actions d'une même partie passent une à une : chacune lit le journal, puis y écrit le numéro suivant. Le
 * serveur tourne en une seule instance, une file en mémoire suffit ; l'unicité de (game_id, seq) reste le garde-fou
 */
export async function runExclusivePerGame<Result>(
	gameId: number,
	work: () => Promise<Result>,
): Promise<Result> {
	const previous = queues.get(gameId) ?? Promise.resolve();
	const current = previous.catch(() => undefined).then(work);
	queues.set(gameId, current);
	try {
		return await current;
	} finally {
		if (queues.get(gameId) === current) queues.delete(gameId);
	}
}
