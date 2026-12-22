/** L'énoncé de la question d'un niveau dans un thème semé (seedTunnelBank) : les scénarios le cherchent à l'écran */
export function seededStatement(themeName: string, difficulty: number): string {
	return `${themeName} · question ${difficulty} ?`;
}
