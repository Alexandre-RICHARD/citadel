import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { ArrowRight, PiggyBank } from "lucide-react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { Arches } from "../../../../components/Arches";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { findCurrentQuestion } from "../../../../helper/game/findCurrentQuestion";
import styles from "./decidePanel.module.scss";

type Props = { game: HostGameFm; play: NonNullable<HostGameFm["play"]> };

// L'équipe vient de réussir : elle continue (question suivante) ou s'arrête et encaisse la cagnotte
export function DecidePanel({ game, play }: Props) {
	const playAction = usePlayAction(game.id);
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
					<Arches
						lit={next.difficulty}
						size={3.2}
					/>
					Question suivante : {difficultyLabels[next.difficulty]}, {next.points}{" "}
					pt
					{next.points > 1 ? "s" : ""}
				</p>
			)}
			<div className={styles.choices}>
				<button
					type="button"
					className={`${styles.button} ${styles.bank}`}
					disabled={playAction.isPending}
					onClick={() =>
						playAction.mutate({ type: GameActionEnum.BANK_STREAK })
					}
				>
					<PiggyBank
						size={32}
						aria-hidden
					/>
					S’arrêter et encaisser {theme.pot}
				</button>
				<button
					type="button"
					className={`${styles.button} ${styles.continue}`}
					disabled={playAction.isPending}
					onClick={() =>
						playAction.mutate({ type: GameActionEnum.CONTINUE_STREAK })
					}
				>
					<ArrowRight
						size={32}
						aria-hidden
					/>
					Continuer
				</button>
			</div>
		</div>
	);
}
