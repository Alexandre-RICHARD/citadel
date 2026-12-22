import { audioOutput } from "./audioOutput";

// Une note : sa fréquence (Hz), son départ et sa durée (secondes), son timbre et son volume
type Tone = {
	frequency: number;
	start: number;
	duration: number;
	type?: OscillatorType;
	volume?: number;
	// Glissando jusqu'à cette fréquence
	slideTo?: number;
};

// Joue une suite de notes synthétisées, sans aucun fichier à charger. Silencieux tant que le son n'est pas activé
export function playTones(tones: readonly Tone[]): void {
	const context = audioOutput.context();
	if (context === null) return;
	const now = context.currentTime;
	for (const tone of tones) {
		const oscillator = context.createOscillator();
		const gain = context.createGain();
		const start = now + tone.start;
		oscillator.type = tone.type ?? "triangle";
		oscillator.frequency.setValueAtTime(tone.frequency, start);
		if (tone.slideTo !== undefined)
			oscillator.frequency.exponentialRampToValueAtTime(
				tone.slideTo,
				start + tone.duration,
			);
		gain.gain.setValueAtTime(tone.volume ?? 0.2, start);
		gain.gain.exponentialRampToValueAtTime(0.001, start + tone.duration);
		oscillator.connect(gain).connect(context.destination);
		oscillator.start(start);
		oscillator.stop(start + tone.duration);
	}
}
