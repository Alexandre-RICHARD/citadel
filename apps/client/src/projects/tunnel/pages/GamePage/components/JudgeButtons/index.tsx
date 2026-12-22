import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";
import { Check, Sparkles, X } from "lucide-react";

import { IntentButton } from "../IntentButton";
import styles from "./judgeButtons.module.scss";

type Props = {
	points: number;
	// Un « Juste » vient d'être annulé après que la salle a lu la réponse : « Faux » n'a plus de sens
	wrongForbidden: boolean;
};

// Les trois verdicts, en grand : « Faux » isolé à gauche, « Juste » à droite sous le pouce, « Bonus » au-dessus
export function JudgeButtons({ points, wrongForbidden }: Props) {
	return (
		<div className={styles.judge}>
			<IntentButton
				intent={HostIntentEnum.JUDGE_WRONG}
				action={{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.WRONG }}
				className={`${styles.button} ${styles.wrong}`}
				disabled={wrongForbidden}
			>
				<X
					size={36}
					strokeWidth={3}
					aria-hidden
				/>
				Faux
				{wrongForbidden && (
					<span className={styles.note}>
						La réponse a déjà été lue : annuler plutôt la question
					</span>
				)}
			</IntentButton>
			<div className={styles.right}>
				<IntentButton
					intent={HostIntentEnum.JUDGE_BONUS}
					action={{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.BONUS }}
					className={`${styles.button} ${styles.bonus}`}
				>
					<Sparkles
						size={28}
						aria-hidden
					/>
					Bonus · {points + 1} pts
				</IntentButton>
				<IntentButton
					intent={HostIntentEnum.JUDGE_CORRECT}
					action={{ type: GameActionEnum.JUDGE, verdict: VerdictEnum.CORRECT }}
					className={`${styles.button} ${styles.correct}`}
				>
					<Check
						size={36}
						strokeWidth={3}
						aria-hidden
					/>
					Juste · {points} pt{points > 1 ? "s" : ""}
				</IntentButton>
			</div>
		</div>
	);
}
