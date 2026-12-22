import { useEffect } from "react";

/**
 * Garde l'écran allumé tant que la page est ouverte (le PC de la TV ne doit pas s'endormir en pleine question). Le
 * navigateur relâche le verrou quand l'onglet passe en arrière-plan : il est redemandé à son retour. Sans HTTPS ou
 * sans prise en charge, rien ne se passe
 */
export function useWakeLock(): void {
	useEffect(() => {
		if (!("wakeLock" in navigator)) return undefined;
		let sentinel: WakeLockSentinel | null = null;
		let isActive = true;

		async function request() {
			if (document.visibilityState !== "visible") return;
			try {
				sentinel = await navigator.wakeLock.request("screen");
				if (!isActive) await sentinel.release();
			} catch {
				// Refusé (batterie faible, onglet caché) : la veille du PC reste réglée à la main, comme prévu
			}
		}

		function onVisibilityChange() {
			void request();
		}

		void request();
		document.addEventListener("visibilitychange", onVisibilityChange);
		return () => {
			isActive = false;
			document.removeEventListener("visibilitychange", onVisibilityChange);
			void sentinel?.release();
		};
	}, []);
}
