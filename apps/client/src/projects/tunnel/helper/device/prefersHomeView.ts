// Un téléphone ouvre l'accueil en navigation libre ; une TV ou un ordinateur suit le présentateur (cahier, §7)
const PHONE_QUERY = "(max-width: 700px), (max-height: 500px)";

export function prefersHomeView(): boolean {
	return (
		typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches
	);
}
