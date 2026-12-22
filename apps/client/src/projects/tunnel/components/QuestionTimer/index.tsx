import { Pause } from "lucide-react";
import { useEffect, useRef } from "react";

import type { LocalTimerFm } from "../../api/model/localTimerFm.type";
import { endOfTimeSound } from "../../helper/sound/endOfTimeSound";
import { computeTimerView } from "../../helper/timer/computeTimerView";
import { useNow } from "../../hooks/useNow";
import styles from "./questionTimer.module.scss";

// Assez souvent pour une barre fluide, sans faire travailler la TV pour rien
const REFRESH_MS = 200;

type Props = {
	timer: LocalTimerFm;
	// La teinte de l'équipe active
	hue: string;
	// Chaque écran joue lui-même le son de fin : la TV seulement, pas la tablette
	withSound?: boolean;
	large?: boolean;
};

/**
 * Le chrono d'une question. La fin est une heure, pas un décompte reçu du serveur : la TV et la tablette tombent à
 * zéro en même temps, quel que soit le retard du réseau. En pause, le temps restant reste figé. Rien n'est
 * automatique à zéro : le présentateur refuse les réponses tardives. L'appelant le remonte (key) à chaque nouvelle
 * heure de fin
 */
export function QuestionTimer({
	timer,
	hue,
	withSound = false,
	large = false,
}: Props) {
	const isPaused = timer.pausedRemainingMs !== null;
	const now = useNow(REFRESH_MS, isPaused ? 0 : timer.endsAtMs + REFRESH_MS);
	const { remainingSeconds, progress } = computeTimerView(timer, now);

	// Le son ne part qu'une fois, et jamais pour un chrono déjà fini à l'ouverture de la page. Un nouveau chrono
	// remonte le composant (key) : ce verrou repart alors de zéro
	const hasRungRef = useRef(remainingSeconds === 0);
	useEffect(() => {
		if (!withSound || remainingSeconds > 0 || hasRungRef.current) return;
		hasRungRef.current = true;
		endOfTimeSound.play();
	}, [remainingSeconds, withSound]);

	return (
		<div
			className={styles.timer}
			data-large={large || undefined}
			data-over={remainingSeconds === 0 || undefined}
			data-paused={isPaused || undefined}
			role="timer"
			aria-label={`${remainingSeconds} secondes restantes${isPaused ? ", en pause" : ""}`}
		>
			{isPaused && (
				<Pause
					className={styles.pause}
					aria-hidden
				/>
			)}
			<span className={styles.seconds}>{remainingSeconds}</span>
			<span className={styles.track}>
				<span
					className={styles.bar}
					style={{ background: hue, transform: `scaleX(${progress})` }}
				/>
			</span>
		</div>
	);
}
