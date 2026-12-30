import { buildArpeggio } from "./buildArpeggio";
import { judgementSounds } from "./judgementSounds";
import { playTones } from "./playTones";
import { SceneSoundEnum } from "./sceneSound.enum";
import type { Tone } from "./tone.type";

const C2 = 65.41;
const C5 = 523.25;
const E5 = 659.25;
const G5 = 783.99;
const C6 = 1046.5;

// Des bruitages courts, synthétisés : jamais de musique (cahier, §7)
const SOUNDS: Record<SceneSoundEnum, readonly Tone[]> = {
	...judgementSounds,
	[SceneSoundEnum.BANK]: [
		{ frequency: C5, start: 0, duration: 0.12 },
		{ frequency: E5, start: 0.08, duration: 0.12 },
		{ frequency: G5, start: 0.16, duration: 0.12 },
		{ frequency: C6, start: 0.24, duration: 0.4 },
	],
	[SceneSoundEnum.STEAL]: [
		{
			frequency: 300,
			start: 0,
			duration: 0.35,
			type: "square",
			volume: 0.08,
			slideTo: 1200,
		},
		{ frequency: G5, start: 0.35, duration: 0.15 },
		{ frequency: C6, start: 0.45, duration: 0.4 },
	],
	// Un cœur qui bat, sous un accord inquiet qui monte
	[SceneSoundEnum.EXTREME]: [
		...buildArpeggio([C2, C2, C2, C2], {
			start: 0,
			step: 0.45,
			duration: 0.3,
			type: "sine",
			volume: 0.4,
		}),
		...buildArpeggio([C2, C2, C2, C2], {
			start: 0.16,
			step: 0.45,
			duration: 0.22,
			type: "sine",
			volume: 0.25,
		}),
		...buildArpeggio([C5 / 2, 311.13, 369.99, 440, C5], {
			start: 0,
			step: 0.36,
			duration: 0.9,
			volume: 0.1,
		}),
	],
	[SceneSoundEnum.TIER]: [
		{ frequency: G5 / 2, start: 0, duration: 0.18 },
		{ frequency: C5, start: 0.15, duration: 0.18 },
		{ frequency: E5, start: 0.3, duration: 0.18 },
		{ frequency: G5, start: 0.45, duration: 0.6, volume: 0.25 },
	],
	// Un souffle qui monte, puis un accord de cuivres
	[SceneSoundEnum.TEAM_ENTRANCE]: [
		{
			frequency: 400,
			start: 0,
			duration: 0.3,
			type: "noise",
			volume: 0.15,
			slideTo: 3000,
		},
		...buildArpeggio([C5 / 2, G5 / 2, C5, E5], {
			start: 0.25,
			step: 0,
			duration: 0.7,
			type: "sawtooth",
			volume: 0.06,
		}),
	],
	[SceneSoundEnum.ALL_TEAMS]: [
		...buildArpeggio([G5 / 2, C5, E5], {
			start: 0,
			step: 0.14,
			duration: 0.16,
		}),
		...buildArpeggio([C5, E5, G5, C6], {
			start: 0.42,
			step: 0,
			duration: 1,
			volume: 0.12,
		}),
	],
	// Un roulement de tambour, puis la révélation
	[SceneSoundEnum.TROPHY]: [
		...Array.from({ length: 8 }, (_, index) => ({
			frequency: 180,
			start: index * 0.06,
			duration: 0.06,
			type: "noise" as const,
			volume: 0.06 + index * 0.012,
		})),
		...buildArpeggio([C5, E5, G5], {
			start: 0.52,
			step: 0.06,
			duration: 0.6,
		}),
	],
	[SceneSoundEnum.VICTORY]: [
		{ frequency: C5, start: 0, duration: 0.2 },
		{ frequency: C5, start: 0.22, duration: 0.12 },
		{ frequency: G5, start: 0.36, duration: 0.2 },
		{ frequency: E5, start: 0.58, duration: 0.2 },
		{ frequency: C6, start: 0.8, duration: 0.8, volume: 0.25 },
	],
};

// Plusieurs bruitages se superposent (un bonus par-dessus une bonne réponse)
export function playSceneSounds(sounds: readonly SceneSoundEnum[]): void {
	if (sounds.length > 0) playTones(sounds.flatMap((sound) => SOUNDS[sound]));
}
