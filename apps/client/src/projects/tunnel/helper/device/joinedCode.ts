const STORAGE_KEY = "tunnel-joined-code";

// Le code de la dernière partie ouverte sur cet appareil : un joueur qui fouille les pages du présentateur se trahit
export const joinedCode = {
	remember(code: string): void {
		try {
			localStorage.setItem(STORAGE_KEY, code);
		} catch {
			// Sans stockage, le piège ne se déclenche pas : sans gravité
		}
	},

	read(): string | null {
		try {
			return localStorage.getItem(STORAGE_KEY);
		} catch {
			return null;
		}
	},
};
