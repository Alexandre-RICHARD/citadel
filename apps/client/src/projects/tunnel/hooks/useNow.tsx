import { useEffect, useState } from "react";

/**
 * L'heure de l'écran, rafraîchie toutes les intervalMs jusqu'à untilMs (la fin d'un chrono ou d'un décompte), puis
 * figée : une fois à zéro, inutile de faire travailler l'écran
 */
export function useNow(intervalMs: number, untilMs: number): number {
	const [now, setNow] = useState(() => Date.now());
	useEffect(() => {
		if (Date.now() >= untilMs) return undefined;
		const timer = setInterval(() => {
			const current = Date.now();
			setNow(current);
			if (current >= untilMs) clearInterval(timer);
		}, intervalMs);
		return () => clearInterval(timer);
	}, [intervalMs, untilMs]);
	return now;
}
