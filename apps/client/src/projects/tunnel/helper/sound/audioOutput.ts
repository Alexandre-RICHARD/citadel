// Le contexte audio n'existe qu'après un geste de l'utilisateur : les navigateurs bloquent le son avant. Partagé par
// tous les bruitages de la page
let audioContext: AudioContext | null = null;

export const audioOutput = {
	// À appeler depuis un clic (« Activer le son ») : débloque le son pour toute la page
	enable(): void {
		audioContext ??= new AudioContext();
		void audioContext.resume();
	},

	isEnabled(): boolean {
		return audioContext?.state === "running";
	},

	// Vide tant que le son n'est pas activé : les bruitages se taisent alors
	context(): AudioContext | null {
		return audioContext?.state === "running" ? audioContext : null;
	},
};
