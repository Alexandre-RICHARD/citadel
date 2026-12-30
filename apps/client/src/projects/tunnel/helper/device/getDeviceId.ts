const STORAGE_KEY = "tunnel-device-id";

// Pas crypto.randomUUID : il n'existe pas en http sur une adresse IP (pré-prod, test en réseau local)
function createDeviceId(): string {
	return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
		byte.toString(16).padStart(2, "0"),
	).join("");
}

/**
 * L'identifiant de cet appareil, tiré une fois puis gardé : le serveur compte les appareils (vingt au plus) et les
 * codes erronés par appareil, pas par adresse, car tous les invités partagent le même wifi. Sans stockage possible
 * (navigation privée stricte), un identifiant par page suffit
 */
export function getDeviceId(): string {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored !== null) return stored;
		const created = createDeviceId();
		localStorage.setItem(STORAGE_KEY, created);
		return created;
	} catch {
		return createDeviceId();
	}
}
