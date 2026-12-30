import type { Tone } from "./tone.type";

type Options = Pick<Tone, "duration" | "type" | "volume"> & {
	start: number;
	// L'écart entre deux notes ; 0 pour un accord
	step: number;
};

// Des notes qui s'enchaînent à intervalle régulier
export function buildArpeggio(
	frequencies: readonly number[],
	{ start, step, ...tone }: Options,
): Tone[] {
	return frequencies.map((frequency, index) => ({
		...tone,
		frequency,
		start: start + index * step,
	}));
}
