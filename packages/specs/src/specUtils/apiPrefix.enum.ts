export enum ApiPrefixEnum {
	GAME_DEATH_COUNTER = "/game-death-counter",
	BACKLOG = "/backlog",
	MAIL = "/mail",
	CONTACT = "/contact",
	AUTH = "/auth",
	TUNNEL = "/tunnel",
	// Hors d'Internet : Caddy ne transmet pas /api/internal, seule la console du NAS l'appelle, par le réseau Docker
	INTERNAL = "/internal",
}
