import { audioOutput } from "./audioOutput";
import type { Tone } from "./tone.type";

// Sans cette montée, chaque note commence par un clic
const ATTACK_SECONDS = 0.008;

function createNoise(context: AudioContext, seconds: number) {
	const length = Math.ceil(context.sampleRate * seconds);
	const buffer = context.createBuffer(1, length, context.sampleRate);
	const samples = buffer.getChannelData(0);
	for (let index = 0; index < length; index += 1)
		samples[index] = Math.random() * 2 - 1;
	const source = context.createBufferSource();
	source.buffer = buffer;
	return source;
}

function slide(frequency: AudioParam, tone: Tone, start: number): void {
	frequency.setValueAtTime(tone.frequency, start);
	if (tone.slideTo !== undefined)
		frequency.exponentialRampToValueAtTime(tone.slideTo, start + tone.duration);
}

function connectSource(
	context: AudioContext,
	tone: Tone,
	start: number,
	output: AudioNode,
): AudioScheduledSourceNode {
	if (tone.type === "noise") {
		const noise = createNoise(context, tone.duration);
		const filter = context.createBiquadFilter();
		filter.type = "bandpass";
		filter.Q.value = 0.7;
		slide(filter.frequency, tone, start);
		noise.connect(filter).connect(output);
		return noise;
	}
	const oscillator = context.createOscillator();
	oscillator.type = tone.type ?? "triangle";
	slide(oscillator.frequency, tone, start);
	oscillator.connect(output);
	return oscillator;
}

// Joue une suite de notes synthétisées, sans aucun fichier à charger. Silencieux tant que le son n'est pas activé
export function playTones(tones: readonly Tone[]): void {
	const context = audioOutput.context();
	if (context === null) return;
	const now = context.currentTime;
	// Plusieurs notes ensemble dépasseraient le volume maximal : le compresseur évite la saturation
	const master = context.createDynamicsCompressor();
	master.connect(context.destination);
	for (const tone of tones) {
		const start = now + tone.start;
		const end = start + tone.duration;
		const gain = context.createGain();
		gain.gain.setValueAtTime(0.001, start);
		gain.gain.exponentialRampToValueAtTime(
			tone.volume ?? 0.2,
			start + ATTACK_SECONDS,
		);
		gain.gain.exponentialRampToValueAtTime(0.001, end);
		gain.connect(master);
		const source = connectSource(context, tone, start, gain);
		source.start(start);
		source.stop(end);
	}
}
