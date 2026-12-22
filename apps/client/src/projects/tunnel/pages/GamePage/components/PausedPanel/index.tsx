import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { Play } from "lucide-react";

import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "../TierPanel/tierPanel.module.scss";

// La partie est en pause (entracte, imprévu) : la TV affiche la pause, la reprise rend la scène d'avant
export function PausedPanel() {
	const { busy, play } = useHostIntent();

	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>Partie en pause</h2>
			<p className={styles.text}>
				La TV affiche la pause. Reprendre ramène la scène d’avant.
			</p>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
				disabled={busy}
				onClick={() => play({ type: GameActionEnum.RESUME_GAME })}
			>
				<Play
					size={20}
					aria-hidden
				/>
				Reprendre la partie
			</button>
		</div>
	);
}
