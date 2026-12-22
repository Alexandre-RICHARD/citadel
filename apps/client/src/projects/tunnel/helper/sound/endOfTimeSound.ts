// Le contexte audio n'existe qu'après un geste de l'utilisateur : les navigateurs bloquent le son avant
let audioContext: AudioContext | null = null;

// Petit bruitage, aucune musique : trois bips descendants, synthétisés (aucun fichier à charger)
const BEEP_FREQUENCIES = [880, 660, 440];
const BEEP_SECONDS = 0.18;

export const endOfTimeSound = {
	// À appeler depuis un clic (« Activer le son ») : débloque le son pour toute la page
	enable(): void {
		audioContext ??= new AudioContext();
		void audioContext.resume();
	},

	isEnabled(): boolean {
		return audioContext?.state === "running";
	},

	play(): void {
		if (audioContext === null) return;
		const start = audioContext.currentTime;
		for (const [index, frequency] of BEEP_FREQUENCIES.entries()) {
			const oscillator = audioContext.createOscillator();
			const gain = audioContext.createGain();
			oscillator.frequency.value = frequency;
			oscillator.type = "triangle";
			const beepStart = start + index * BEEP_SECONDS * 1.3;
			gain.gain.setValueAtTime(0.25, beepStart);
			gain.gain.exponentialRampToValueAtTime(0.001, beepStart + BEEP_SECONDS);
			oscillator.connect(gain).connect(audioContext.destination);
			oscillator.start(beepStart);
			oscillator.stop(beepStart + BEEP_SECONDS);
		}
	},
};
