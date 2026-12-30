// Un nombre et son nom accordé : « 1 point », « 4 points »
export function countOf(count: number, noun: string): string {
	return `${count} ${noun}${count > 1 ? "s" : ""}`;
}
