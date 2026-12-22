import { getDeviceId } from "./getDeviceId";

// L'en-tête qui présente l'appareil à l'API joueurs
export function deviceHeaders(): Record<string, string> {
	return { "X-Tunnel-Device": getDeviceId() };
}
