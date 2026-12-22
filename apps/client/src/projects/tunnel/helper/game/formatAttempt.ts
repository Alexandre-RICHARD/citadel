// « 2e tentative » : affiché seulement à partir de la deuxième ; null pour la première
export function formatAttempt(attempt: number): string | null {
	return attempt <= 1 ? null : `${attempt}e tentative`;
}
