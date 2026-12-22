/**
 * Répartit les joueurs au hasard en teamCount équipes dont les tailles diffèrent d'un joueur au plus : mélange de
 * Fisher-Yates, puis distribution à tour de rôle. random : Math.random, remplaçable dans les tests
 */
export function distributePlayers(
	players: readonly string[],
	teamCount: number,
	random: () => number = Math.random,
): string[][] {
	const shuffled = [...players];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const swapIndex = Math.floor(random() * (index + 1));
		const current = shuffled[index];
		shuffled[index] = shuffled[swapIndex];
		shuffled[swapIndex] = current;
	}

	const teams = Array.from({ length: teamCount }, (): string[] => []);
	shuffled.forEach((player, index) => teams[index % teamCount]?.push(player));
	return teams;
}
