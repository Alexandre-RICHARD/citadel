import type { PlayerClientBean } from "../bean/play/playerClientBean.type.ts";

// Ce qu'il faut lire d'une requête Express, typée ou non
type PlayerRequest = {
	ip?: string | undefined;
	get(name: string): string | undefined;
	query: unknown;
};

// L'identifiant tiré au hasard par le navigateur ; tout autre texte est ignoré
const DEVICE_ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

/**
 * L'appareil derrière une requête de l'API joueurs. L'identifiant vient de l'en-tête X-Tunnel-Device, ou du
 * paramètre device pour le flux SSE (EventSource ne pose pas d'en-tête). Sans identifiant valable, l'adresse en tient
 * lieu. `request.ip` : l'IP réelle, posée par le middleware realClientIp
 */
export function readPlayerClient(request: PlayerRequest): PlayerClientBean {
	const ip = request.ip ?? "unknown";
	const { query } = request;
	const deviceId =
		request.get("x-tunnel-device") ??
		(typeof query === "object" && query !== null && "device" in query
			? query.device
			: undefined);
	return {
		ip,
		deviceKey:
			typeof deviceId === "string" && DEVICE_ID_PATTERN.test(deviceId)
				? `device:${deviceId}`
				: `ip:${ip}`,
	};
}
