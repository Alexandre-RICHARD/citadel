import type { LocalTimerFm } from "../../api/model/localTimerFm.type";
import { computeRemainingSeconds } from "./computeRemainingSeconds";

type TimerView = { remainingSeconds: number; progress: number };

/**
 * Ce qu'affiche un chrono à un instant donné : les secondes restantes et la part de la barre encore pleine (de 1 à 0).
 * En pause, le temps restant est figé, quelle que soit l'heure
 */
export function computeTimerView(
	timer: LocalTimerFm,
	nowMs: number,
): TimerView {
	const remainingMs = timer.pausedRemainingMs ?? timer.endsAtMs - nowMs;
	return {
		remainingSeconds: computeRemainingSeconds(remainingMs, 0),
		progress: Math.max(
			0,
			Math.min(1, remainingMs / (timer.durationSeconds * 1000)),
		),
	};
}
