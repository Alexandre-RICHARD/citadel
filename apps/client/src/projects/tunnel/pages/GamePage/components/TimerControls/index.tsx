import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { Pause, Play, Plus } from "lucide-react";

import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./timerControls.module.scss";

type Props = { isPaused: boolean };

// Les temps ajoutés d'un appui : assez pour une hésitation, sans pouvoir doubler le chrono par mégarde
const EXTENSIONS_SECONDS = [15, 30];

// Le chrono de la question affichée : pause, reprise et temps ajouté, sans confirmation (rien d'irréversible)
export function TimerControls({ isPaused }: Props) {
	const { busy, play } = useHostIntent();

	return (
		<div
			className={styles.controls}
			role="group"
			aria-label="Chrono"
		>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
				disabled={busy}
				onClick={() =>
					play({
						type: isPaused
							? GameActionEnum.RESUME_TIMER
							: GameActionEnum.PAUSE_TIMER,
					})
				}
			>
				{isPaused ? (
					<Play
						size={18}
						aria-hidden
					/>
				) : (
					<Pause
						size={18}
						aria-hidden
					/>
				)}
				{isPaused ? "Reprendre" : "Pause"}
			</button>
			{EXTENSIONS_SECONDS.map((seconds) => (
				<button
					key={seconds}
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					disabled={busy}
					onClick={() => play({ type: GameActionEnum.EXTEND_TIMER, seconds })}
				>
					<Plus
						size={16}
						aria-hidden
					/>
					{seconds} s
				</button>
			))}
		</div>
	);
}
