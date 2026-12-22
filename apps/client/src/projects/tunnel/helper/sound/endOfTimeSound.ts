import { playTones } from "./playTones";

// Petit bruitage, aucune musique : trois bips descendants à la fin du chrono
const BEEP_FREQUENCIES = [880, 660, 440];
const BEEP_SECONDS = 0.18;

export const endOfTimeSound = {
	play(): void {
		playTones(
			BEEP_FREQUENCIES.map((frequency, index) => ({
				frequency,
				start: index * BEEP_SECONDS * 1.3,
				duration: BEEP_SECONDS,
				volume: 0.25,
			})),
		);
	},
};
