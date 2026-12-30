import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import { ArrowRight, LogOut } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import styles from "../DecidePanel/decidePanel.module.scss";
import { IntentButton } from "../IntentButton";

type Props = { game: HostGameFm; play: NonNullable<HostGameFm["play"]> };

/**
 * Une question vient d'être annulée : l'équipe joue la suivante (la remplaçante, ou la question d'après) ou se retire.
 * Garde-fou : sans aucune bonne réponse pendant ce tour, se retirer ne rapporte rien
 */
export function ReplacementPanel({ game, play }: Props) {
	const theme = game.themes.find(({ id }) => id === play.themeId);
	const next = theme?.questions.find(({ id }) => id === play.questionId);
	if (theme === undefined || next === undefined) return null;
	const canBank = play.successCount > 0;

	return (
		<div className={styles.panel}>
			<p className={styles.pot}>
				Question annulée. Cagnotte de {theme.name} :{" "}
				<strong>{theme.pot}</strong>
			</p>
			<p className={styles.next}>
				<DifficultyArches
					difficulty={next.difficulty}
					size={3.2}
				/>
				À jouer : {difficultyLabels[next.difficulty]}, {next.points} pt
				{next.points > 1 ? "s" : ""}
			</p>
			<div className={styles.choices}>
				<IntentButton
					intent={HostIntentEnum.WITHDRAW}
					action={{ type: GameActionEnum.WITHDRAW }}
					className={`${styles.button} ${styles.bank}`}
				>
					<LogOut
						size={32}
						aria-hidden
					/>
					{canBank
						? `Se retirer et encaisser ${theme.pot}`
						: "Se retirer sans rien encaisser"}
				</IntentButton>
				<IntentButton
					intent={HostIntentEnum.PLAY_REPLACEMENT}
					action={{ type: GameActionEnum.PLAY_REPLACEMENT }}
					className={`${styles.button} ${styles.continue}`}
				>
					<ArrowRight
						size={32}
						aria-hidden
					/>
					Jouer la question
				</IntentButton>
			</div>
		</div>
	);
}
