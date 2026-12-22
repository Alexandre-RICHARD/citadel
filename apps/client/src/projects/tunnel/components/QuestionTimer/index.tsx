import { useEffect, useRef } from "react";

import { endOfTimeSound } from "../../helper/sound/endOfTimeSound";
import { computeRemainingSeconds } from "../../helper/timer/computeRemainingSeconds";
import { useNow } from "../../hooks/useNow";
import styles from "./questionTimer.module.scss";

// Assez souvent pour une barre fluide, sans faire travailler la TV pour rien
const REFRESH_MS = 200;

type Props = {
	endsAtMs: number;
	durationSeconds: number;
	// La teinte de l'équipe active
	hue: string;
	// Chaque écran joue lui-même le son de fin : la TV seulement, pas la tablette
	withSound?: boolean;
	large?: boolean;
};

/**
 * Le chrono d'une question. La fin est une heure, pas un décompte reçu du serveur : la TV et la tablette tombent à
 * zéro en même temps, quel que soit le retard du réseau. Rien n'est automatique à zéro : le présentateur refuse les
 * réponses tardives
 */
export function QuestionTimer({
	endsAtMs,
	durationSeconds,
	hue,
	withSound = false,
	large = false,
}: Props) {
	const now = useNow(REFRESH_MS, endsAtMs + REFRESH_MS);
	const remaining = computeRemainingSeconds(endsAtMs, now);
	const progress = Math.max(
		0,
		Math.min(1, (endsAtMs - now) / (durationSeconds * 1000)),
	);

	// Le son ne part qu'une fois, et jamais pour un chrono déjà fini à l'ouverture de la page. Un nouveau chrono
	// remonte le composant (key) : ce verrou repart alors de zéro
	const hasRungRef = useRef(remaining === 0);
	useEffect(() => {
		if (!withSound || remaining > 0 || hasRungRef.current) return;
		hasRungRef.current = true;
		endOfTimeSound.play();
	}, [remaining, withSound]);

	return (
		<div
			className={styles.timer}
			data-large={large || undefined}
			data-over={remaining === 0 || undefined}
			role="timer"
			aria-label={`${remaining} secondes restantes`}
		>
			<span className={styles.seconds}>{remaining}</span>
			<span className={styles.track}>
				<span
					className={styles.bar}
					style={{ background: hue, transform: `scaleX(${progress})` }}
				/>
			</span>
		</div>
	);
}
