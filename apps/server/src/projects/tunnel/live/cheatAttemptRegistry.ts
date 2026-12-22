/**
 * Les tentatives de triche de chaque partie (page « Bien essayé »), comptées en mémoire : le compteur ne sert qu'à
 * faire rougir le « i » du présentateur pendant la soirée, il n'a pas à survivre à un redémarrage
 */
class CheatAttemptRegistry {
	private readonly countByGame = new Map<number, number>();

	record(gameId: number): void {
		this.countByGame.set(gameId, this.count(gameId) + 1);
	}

	count(gameId: number): number {
		return this.countByGame.get(gameId) ?? 0;
	}
}

export const cheatAttemptRegistry = new CheatAttemptRegistry();
