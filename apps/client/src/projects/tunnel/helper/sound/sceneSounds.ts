import { playTones } from "./playTones";
import { SceneSoundEnum } from "./sceneSound.enum";

const C5 = 523.25;
const E5 = 659.25;
const G5 = 783.99;
const C6 = 1046.5;

// Des bruitages courts, synthétisés : jamais de musique (cahier, §7)
const SOUNDS: Record<SceneSoundEnum, Parameters<typeof playTones>[0]> = {
	[SceneSoundEnum.CORRECT]: [
		{ frequency: E5, start: 0, duration: 0.14 },
		{ frequency: C6, start: 0.1, duration: 0.3 },
	],
	[SceneSoundEnum.WRONG]: [
		{
			frequency: 180,
			start: 0,
			duration: 0.45,
			type: "sawtooth",
			volume: 0.12,
			slideTo: 110,
		},
	],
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
	[SceneSoundEnum.EXTREME]: [
		{
			frequency: 70,
			start: 0,
			duration: 1.4,
			type: "sawtooth",
			volume: 0.14,
			slideTo: 55,
		},
		{ frequency: 140, start: 0, duration: 1.2, type: "square", volume: 0.05 },
		{
			frequency: 98,
			start: 0.9,
			duration: 0.9,
			type: "sawtooth",
			volume: 0.12,
			slideTo: 49,
		},
	],
	[SceneSoundEnum.TIER]: [
		{ frequency: G5 / 2, start: 0, duration: 0.18 },
		{ frequency: C5, start: 0.15, duration: 0.18 },
		{ frequency: E5, start: 0.3, duration: 0.18 },
		{ frequency: G5, start: 0.45, duration: 0.6, volume: 0.25 },
	],
	[SceneSoundEnum.VICTORY]: [
		{ frequency: C5, start: 0, duration: 0.2 },
		{ frequency: C5, start: 0.22, duration: 0.12 },
		{ frequency: G5, start: 0.36, duration: 0.2 },
		{ frequency: E5, start: 0.58, duration: 0.2 },
		{ frequency: C6, start: 0.8, duration: 0.8, volume: 0.25 },
	],
};

export function playSceneSound(sound: SceneSoundEnum): void {
	playTones(SOUNDS[sound]);
}
