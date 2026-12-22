// Un prénom réduit à son initiale, en majuscule et suivie d'un point : « camille » devient « C. »
export function toInitial(name: string): string {
	const first = Array.from(name.trim())[0];
	return first === undefined ? "" : `${first.toUpperCase()}.`;
}
