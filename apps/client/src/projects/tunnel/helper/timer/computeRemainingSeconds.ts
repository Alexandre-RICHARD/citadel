// Les secondes restantes d'un chrono, arrondies au supérieur (« 1 » jusqu'au bout), jamais négatives
export function computeRemainingSeconds(
	endsAtMs: number,
	nowMs: number,
): number {
	return Math.max(0, Math.ceil((endsAtMs - nowMs) / 1000));
}
