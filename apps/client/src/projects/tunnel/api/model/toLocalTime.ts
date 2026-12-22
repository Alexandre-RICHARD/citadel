// Une heure du serveur ramenée à l'horloge de l'écran : l'écart entre les deux horloges est mesuré à la réception
export function toLocalTime(
	serverIso: string,
	serverNowIso: string,
	receivedAtMs: number,
): number {
	return Date.parse(serverIso) - (Date.parse(serverNowIso) - receivedAtMs);
}
