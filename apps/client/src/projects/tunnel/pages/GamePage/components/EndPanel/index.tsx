import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { Archive, ChartColumn, Lock, PartyPopper } from "lucide-react";
import { useState } from "react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { RecapLinkActions } from "../../../../components/RecapLinkActions";
import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import { StatsControls } from "../StatsControls";
import styles from "./endPanel.module.scss";

type Props = { game: HostGameFm };

function ClosedPanel({ game }: Props) {
	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>Partie clôturée</h2>
			<p className={styles.text}>
				Le code ne fonctionne plus et les prénoms sont réduits à leur initiale.
				Seul le récapitulatif reste ouvert.
			</p>
			<RecapLinkActions token={game.recapToken} />
		</div>
	);
}

// Après le verrouillage : les stats, le récapitulatif, le hors compétition (une seule fois) et la clôture. Pendant le
// défilé des stats, il n'y a que lui : une fenêtre de confirmation le remplacerait à la TV
function LockedPanel({ game }: Props) {
	const { busy, confirm } = useHostIntent();
	const [slideIndex, setSlideIndex] = useState<number | null>(null);
	const hasQuestionsLeft = game.themes.some(({ questions }) =>
		questions.some(({ state }) => state !== QuestionStateEnum.VALIDATED),
	);
	if (slideIndex !== null && game.stats !== null)
		return (
			<StatsControls
				game={game}
				stats={game.stats}
				index={slideIndex}
				onChange={setSlideIndex}
				onStop={() => setSlideIndex(null)}
			/>
		);
	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>
				{game.freePlay ? "Hors compétition terminé" : "Résultat verrouillé"}
			</h2>
			<p className={styles.text}>
				Le classement officiel est figé. Le récapitulatif reprend le classement
				et les questions validées, avec leurs réponses.
			</p>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.lock}`}
				disabled={busy}
				onClick={() => setSlideIndex(0)}
			>
				<ChartColumn
					size={22}
					aria-hidden
				/>
				Montrer les stats à la TV
			</button>
			<RecapLinkActions token={game.recapToken} />
			<div className={styles.actions}>
				{!game.freePlay && hasQuestionsLeft && (
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={busy}
						onClick={() =>
							confirm({
								dialog: HostDialogEnum.START_FREE_PLAY,
								action: { type: GameActionEnum.START_FREE_PLAY },
							})
						}
					>
						<PartyPopper
							size={22}
							aria-hidden
						/>
						Finir les questions pour le plaisir
					</button>
				)}
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					disabled={busy}
					onClick={() =>
						confirm({
							dialog: HostDialogEnum.CLOSE_GAME,
							action: { type: GameActionEnum.CLOSE_GAME },
						})
					}
				>
					<Archive
						size={18}
						aria-hidden
					/>
					Clôturer la partie
				</button>
			</div>
		</div>
	);
}

// La fin : les derniers ajustements (à côté), puis le verrouillage du classement officiel, qui affiche la victoire
export function EndPanel({ game }: Props) {
	const { busy, confirm } = useHostIntent();

	if (game.status === GameStatusEnum.CLOSED) return <ClosedPanel game={game} />;
	if (game.status !== GameStatusEnum.FINISHED)
		return <LockedPanel game={game} />;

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
