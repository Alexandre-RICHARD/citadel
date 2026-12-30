export function sumPoints(items: readonly { points: number }[]): number {
	return items.reduce((sum, { points }) => sum + points, 0);
}
