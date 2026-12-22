const STORAGE_KEY = "tunnel-device-id";

/**
 * L'identifiant de cet appareil, tiré une fois puis gardé : le serveur compte les appareils (vingt au plus) et les
 * codes erronés par appareil, pas par adresse, car tous les invités partagent le même wifi. Sans stockage possible
 * (navigation privée stricte), un identifiant par page suffit
 */
export function getDeviceId(): string {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored !== null) return stored;
		const created = crypto.randomUUID();
		localStorage.setItem(STORAGE_KEY, created);
		return created;
	} catch {
		return crypto.randomUUID();
	}
}
