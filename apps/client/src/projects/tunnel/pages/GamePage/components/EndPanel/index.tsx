import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { Lock } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./endPanel.module.scss";

type Props = { game: HostGameFm };

// La fin : les derniers ajustements (à côté), puis le verrouillage du classement officiel, qui affiche la victoire
export function EndPanel({ game }: Props) {
	const { busy, confirm } = useHostIntent();

	if (game.status !== GameStatusEnum.FINISHED)
		return (
			<div className={styles.panel}>
				<h2 className={styles.title}>Résultat verrouillé</h2>
				<p className={styles.text}>
					Le classement officiel est figé, et la TV affiche la victoire. Bravo à
					tous !
				</p>
			</div>
		);

	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>La partie est terminée</h2>
			<p className={styles.text}>
				Ajouter ou retirer des points si besoin (jeu bonus en cas d’égalité en
				tête), puis verrouiller le résultat : la TV affiche alors l’équipe
				gagnante.
			</p>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.lock}`}
				disabled={busy}
				onClick={() =>
					confirm({
						dialog: HostDialogEnum.LOCK_RESULT,
						action: { type: GameActionEnum.LOCK_RESULT },
					})
				}
			>
				<Lock
					size={22}
					aria-hidden
				/>
				Verrouiller le résultat
			</button>
		</div>
	);
}
