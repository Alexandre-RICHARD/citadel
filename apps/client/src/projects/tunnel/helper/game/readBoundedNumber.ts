// Un nombre entier saisi, ramené dans ses bornes ; null s'il n'en est pas un (le champ reprend alors sa valeur)
export function readBoundedNumber(
	raw: string,
	min: number,
	max: number,
): number | null {
	const value = Math.round(Number(raw));
	if (raw.trim() === "" || Number.isNaN(value)) return null;
	return Math.min(max, Math.max(min, value));
}
