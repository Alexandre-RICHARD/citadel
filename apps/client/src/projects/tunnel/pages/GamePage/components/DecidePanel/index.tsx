import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import { ArrowRight, Ban, PiggyBank } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { findCurrentQuestion } from "../../../../helper/game/findCurrentQuestion";
import { useHostIntent } from "../../intent/useHostIntent";
import { IntentButton } from "../IntentButton";
import styles from "./decidePanel.module.scss";

type Props = { game: HostGameFm; play: NonNullable<HostGameFm["play"]> };

/**
 * L'équipe vient de réussir : elle continue (question suivante) ou s'arrête et encaisse la cagnotte. La question
 * qu'elle vient de réussir peut encore être annulée si elle s'avère fausse ou contestée
 */
export function DecidePanel({ game, play }: Props) {
	const { busy, confirm } = useHostIntent();
	const theme = game.themes.find(({ id }) => id === play.themeId);
	if (theme === undefined) return null;
	const next = findCurrentQuestion(theme.questions);

	return (
		<div className={styles.panel}>
			<p className={styles.pot}>
				Cagnotte de {theme.name} : <strong>{theme.pot}</strong>
			</p>
			{next !== undefined && (
				<p className={styles.next}>
					<DifficultyArches
						difficulty={next.difficulty}
						size={3.2}
					/>
					Question suivante : {difficultyLabels[next.difficulty]}, {next.points}{" "}
					pt
					{next.points > 1 ? "s" : ""}
				</p>
			)}
			<div className={styles.choices}>
				<IntentButton
					intent={HostIntentEnum.BANK_STREAK}
					action={{ type: GameActionEnum.BANK_STREAK }}
					className={`${styles.button} ${styles.bank}`}
				>
					<PiggyBank
						size={32}
						aria-hidden
					/>
					S’arrêter et encaisser {theme.pot}
				</IntentButton>
				<IntentButton
					intent={HostIntentEnum.CONTINUE_STREAK}
					action={{ type: GameActionEnum.CONTINUE_STREAK }}
					className={`${styles.button} ${styles.continue}`}
				>
					<ArrowRight
						size={32}
						aria-hidden
					/>
					Continuer
				</IntentButton>
			</div>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.cancel}`}
				disabled={busy}
				onClick={() =>
					confirm({
						dialog: HostDialogEnum.CANCEL_QUESTION,
						action: { type: GameActionEnum.CANCEL_QUESTION },
						description:
							"La question qui vient d’être réussie est retirée avec ses points, sans pénalité, et une question de réserve prend sa place.",
					})
				}
			>
				<Ban
					size={18}
					aria-hidden
				/>
				Annuler la question réussie
			</button>
		</div>
	);
}
