import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";
import { Check, Sparkles, X } from "lucide-react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import styles from "./judgeButtons.module.scss";

type Props = {
	gameId: number;
	points: number;
	// Un « Juste » vient d'être annulé après que la salle a lu la réponse : « Faux » n'a plus de sens
	wrongForbidden: boolean;
};

// Les trois verdicts, en grand : « Faux » isolé à gauche, « Juste » à droite sous le pouce, « Bonus » au-dessus
export function JudgeButtons({ gameId, points, wrongForbidden }: Props) {
	const playAction = usePlayAction(gameId);

	function judge(verdict: VerdictEnum) {
		playAction.mutate({ type: GameActionEnum.JUDGE, verdict });
	}

	return (
		<div className={styles.judge}>
			<button
				type="button"
				className={`${styles.button} ${styles.wrong}`}
				disabled={wrongForbidden || playAction.isPending}
				onClick={() => judge(VerdictEnum.WRONG)}
			>
				<X
					size={36}
					strokeWidth={3}
					aria-hidden
				/>
				Faux
				{wrongForbidden && (
					<span className={styles.note}>La réponse a déjà été lue</span>
				)}
			</button>
			<div className={styles.right}>
				<button
					type="button"
					className={`${styles.button} ${styles.bonus}`}
					disabled={playAction.isPending}
					onClick={() => judge(VerdictEnum.BONUS)}
				>
					<Sparkles
						size={28}
						aria-hidden
					/>
					Bonus · {points + 1} pts
				</button>
				<button
					type="button"
					className={`${styles.button} ${styles.correct}`}
					disabled={playAction.isPending}
					onClick={() => judge(VerdictEnum.CORRECT)}
				>
					<Check
						size={36}
						strokeWidth={3}
						aria-hidden
					/>
					Juste · {points} pt{points > 1 ? "s" : ""}
				</button>
			</div>
		</div>
	);
}
