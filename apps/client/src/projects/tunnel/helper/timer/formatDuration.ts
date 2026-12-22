// Une durée lisible depuis le canapé : « 12 min », puis « 1 h 05 »
export function formatDuration(durationMs: number): string {
	const totalMinutes = Math.max(0, Math.floor(durationMs / 60_000));
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;
	if (hours === 0) return `${minutes} min`;
	return `${hours} h ${String(minutes).padStart(2, "0")}`;
}
