import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { ArrowRight, PiggyBank, X } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./turnEndPanel.module.scss";

type Props = { game: HostGameFm; turnEnd: NonNullable<HostGameFm["turnEnd"]> };

/**
 * Le tour est fini et la salle regarde son résultat : la console le montre aussi, et c'est le présentateur qui passe
 * à la suite, pour lui comme pour la TV
 */
export function TurnEndPanel({ game, turnEnd }: Props) {
	const { busy, play } = useHostIntent();
	const theme = game.themes.find(({ id }) => id === turnEnd.themeId);
	const nextTeam = game.teams.find(({ id }) => id === game.play?.activeTeamId);
	const isGameOver = game.play?.phase === TurnPhaseEnum.OVER;
	const isWrong = turnEnd.bankedPoints === null;
	const Icon = isWrong ? X : PiggyBank;

	return (
		<div className={styles.panel}>
			<h2
				className={styles.title}
				data-wrong={isWrong || undefined}
			>
				<Icon
					size={48}
					strokeWidth={3}
					aria-hidden
				/>
				{isWrong ? "Faux" : `Encaissé : +${turnEnd.bankedPoints}`}
			</h2>
			{theme !== undefined && (
				<p className={styles.text}>
					{theme.name}
					{theme.isCompleted && " · thème terminé"}
					{theme.pot > 0 && ` · cagnotte de ${theme.pot} toujours en jeu`}
				</p>
			)}
			<button
				type="button"
				className={styles.next}
				disabled={busy}
				onClick={() =>
					play({
						type: GameActionEnum.SHOW_SCENE,
						scene: isGameOver ? SceneEnum.RANKING : SceneEnum.BOARD,
					})
				}
			>
				<ArrowRight
					size={32}
					aria-hidden
				/>
				Passer à la suite
			</button>
			<p className={styles.text}>
				{isGameOver || nextTeam === undefined
					? "Ensuite : le classement, la partie est terminée"
					: `Ensuite : au tour de ${nextTeam.name}`}
			</p>
		</div>
	);
}
