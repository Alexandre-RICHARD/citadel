import { buildArpeggio } from "./buildArpeggio";
import { SceneSoundEnum } from "./sceneSound.enum";
import type { Tone } from "./tone.type";

const C2 = 65.41;
const C3 = 130.81;
const C4 = 261.63;
const E_FLAT4 = 311.13;
const G_FLAT4 = 369.99;
const G4 = 392;
const A4 = 440;
const C5 = 523.25;
const E5 = 659.25;
const G5 = 783.99;
const C6 = 1046.5;
const E6 = 1318.51;
const G6 = 1567.98;
const C7 = 2093;

type JudgementSound =
	| SceneSoundEnum.CORRECT_EASY
	| SceneSoundEnum.CORRECT_INTERMEDIATE
	| SceneSoundEnum.CORRECT_HARD
	| SceneSoundEnum.CORRECT_EXTREME
	| SceneSoundEnum.BONUS
	| SceneSoundEnum.WRONG_EASY
	| SceneSoundEnum.WRONG_INTERMEDIATE
	| SceneSoundEnum.WRONG_HARD
	| SceneSoundEnum.WRONG_EXTREME;

// Un coup sourd, qui se sent plus qu'il ne s'entend
function boom(start: number, duration: number, volume: number): Tone {
	return {
		frequency: 150,
		slideTo: 38,
		start,
		duration,
		type: "sine",
		volume,
	};
}

// Un coup de timbale : une note grave et ronde, tenue. Un timbre grave et riche qui glisse (scie, carré) sonne comme un
// pet : les sons d'échec et de tension n'en ont donc jamais
function timpani(start: number, duration: number, volume: number): Tone[] {
	return [
		{ frequency: C2, start, duration, type: "sine", volume },
		{
			frequency: C3,
			start,
			duration: duration * 0.6,
			type: "sine",
			volume: volume * 0.5,
		},
	];
}

// Du plus léger au plus spectaculaire : chaque niveau ajoute des notes, de la durée et du coffre au précédent
export const judgementSounds: Record<JudgementSound, readonly Tone[]> = {
	// Un « ding » clair
	[SceneSoundEnum.CORRECT_EASY]: [
		...buildArpeggio([G5, C6], { start: 0, step: 0.09, duration: 0.35 }),
		{ frequency: C7, start: 0.09, duration: 0.5, type: "sine", volume: 0.07 },
	],
	// Un arpège qui monte, avec des étincelles
	[SceneSoundEnum.CORRECT_INTERMEDIATE]: [
		...buildArpeggio([C5, E5, G5, C6], {
			start: 0,
			step: 0.075,
			duration: 0.4,
		}),
		...buildArpeggio([E6, G6, C7], {
			start: 0.32,
			step: 0.06,
			duration: 0.35,
			type: "sine",
			volume: 0.08,
		}),
	],
	// Un élan, puis un accord plein posé sur un coup sourd
	[SceneSoundEnum.CORRECT_HARD]: [
		...buildArpeggio([G4, C5, E5, G5], {
			start: 0,
			step: 0.07,
			duration: 0.25,
			type: "square",
			volume: 0.07,
		}),
		boom(0.3, 0.6, 0.45),
		...buildArpeggio([C5, E5, G5, C6], {
			start: 0.3,
			step: 0,
			duration: 0.95,
			volume: 0.13,
		}),
		...buildArpeggio([C6, E6, G6, C7], {
			start: 0.42,
			step: 0.07,
			duration: 0.4,
			type: "sine",
			volume: 0.08,
		}),
	],
	// Une montée en tension, un coup de cymbale, puis une fanfare
	[SceneSoundEnum.CORRECT_EXTREME]: [
		...buildArpeggio([C4, E5 / 2, G4, C5, E5, G5, C6], {
			start: 0,
			step: 0.075,
			duration: 0.2,
			volume: 0.14,
		}),
		{
			frequency: 1500,
			slideTo: 7000,
			start: 0,
			duration: 0.55,
			type: "noise",
			volume: 0.08,
		},
		...timpani(0.55, 1, 0.4),
		{
			frequency: 7000,
			slideTo: 4000,
			start: 0.55,
			duration: 1.4,
			type: "noise",
			volume: 0.18,
		},
		...buildArpeggio([C5, E5, G5], {
			start: 0.55,
			step: 0,
			duration: 0.4,
			volume: 0.14,
		}),
		...buildArpeggio([C5, E5, G5, C6, E6], {
			start: 0.95,
			step: 0,
			duration: 1.5,
			volume: 0.13,
		}),
		...buildArpeggio([C6, E6, G6, C7, G6, C7], {
			start: 1,
			step: 0.09,
			duration: 0.5,
			type: "sine",
			volume: 0.1,
		}),
	],
	// Des pièces qui tombent, par-dessus le son de la bonne réponse
	[SceneSoundEnum.BONUS]: buildArpeggio([G6, C7, G6, C7, E6 * 2], {
		start: 0.55,
		step: 0.1,
		duration: 0.3,
		type: "square",
		volume: 0.05,
	}),
	// Deux notes qui descendent, « oh-oh »
	[SceneSoundEnum.WRONG_EASY]: buildArpeggio([G4, E_FLAT4], {
		start: 0,
		step: 0.18,
		duration: 0.35,
	}),
	// Trois notes, jusqu'au grave, sur une timbale
	[SceneSoundEnum.WRONG_INTERMEDIATE]: [
		...buildArpeggio([G4, E_FLAT4, C4], {
			start: 0,
			step: 0.17,
			duration: 0.45,
		}),
		...timpani(0.34, 0.6, 0.25),
	],
	// Deux accords mineurs, plaqués comme une mauvaise nouvelle
	[SceneSoundEnum.WRONG_HARD]: [
		...buildArpeggio([C4, E_FLAT4, G4], {
			start: 0,
			step: 0,
			duration: 0.3,
			volume: 0.14,
		}),
		...timpani(0, 0.4, 0.3),
		...buildArpeggio([C3, C4, E_FLAT4, G_FLAT4], {
			start: 0.32,
			step: 0,
			duration: 1.1,
			volume: 0.14,
		}),
		...timpani(0.32, 1.1, 0.4),
	],
	// Une chute de notes, puis un gong et un accord dissonant qui s'éteignent lentement
	[SceneSoundEnum.WRONG_EXTREME]: [
		...buildArpeggio([C5, A4, G_FLAT4, E_FLAT4, C4], {
			start: 0,
			step: 0.1,
			duration: 0.25,
		}),
		...timpani(0.5, 1.8, 0.5),
		...timpani(0.95, 1.4, 0.35),
		...buildArpeggio([C3, C4, E_FLAT4, G_FLAT4, A4], {
			start: 0.5,
			step: 0,
			duration: 2,
			volume: 0.12,
		}),
		{
			frequency: 4500,
			slideTo: 2500,
			start: 0.5,
			duration: 1.6,
			type: "noise",
			volume: 0.12,
		},
	],
};
