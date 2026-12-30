// Une note : sa fréquence (Hz), son départ et sa durée (secondes), son timbre et son volume. noise : un souffle filtré
// autour de cette fréquence (cymbale, explosion), au lieu d'une note
export type Tone = {
	frequency: number;
	start: number;
	duration: number;
	type?: OscillatorType | "noise";
	volume?: number;
	// Glissando jusqu'à cette fréquence
	slideTo?: number;
};
