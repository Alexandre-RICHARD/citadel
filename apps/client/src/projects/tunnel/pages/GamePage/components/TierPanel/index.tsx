import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { tierRules } from "@citadel/specs/src/projects/tunnel/helper/game/tierRules";
import { Flag, MonitorPlay, Rocket } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { rankTeams } from "../../../../helper/game/rankTeams";
import { useHostIntent } from "../../intent/useHostIntent";
import { IntentButton } from "../IntentButton";
import styles from "./tierPanel.module.scss";

type Props = { game: HostGameFm; tierIndex: number };

/**
 * Une équipe a atteint la cible d'un palier : la partie est en pause. Le présentateur affiche le menu à la TV quand la
 * salle a vu l'encaissement, puis appuie sur le choix annoncé à voix haute
 */
export function TierPanel({ game, tierIndex }: Props) {
	const { busy, play } = useHostIntent();
	const labels = tierRules.labels[tierIndex] ?? tierRules.labels[0];
	const leader = rankTeams(game.teams)[0];
	const percent = game.tiers?.percents[tierIndex];
	const target = game.tiers?.targets[tierIndex];

	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>
				Palier {percent} % atteint
				{leader !== undefined && ` par ${leader.name}`}
			</h2>
			<p className={styles.text}>
				Cible : {target} points. Les joueurs décident à voix haute de continuer
				ou d’accepter la fin.
			</p>
			{game.scene !== SceneEnum.TIER_REACHED && (
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
					disabled={busy}
					onClick={() =>
						play({
							type: GameActionEnum.SHOW_SCENE,
							scene: SceneEnum.TIER_REACHED,
						})
					}
				>
					<MonitorPlay
						size={20}
						aria-hidden
					/>
					Afficher le menu à la TV
				</button>
			)}
			<div className={styles.choices}>
				<IntentButton
					intent={HostIntentEnum.ACCEPT_END}
					action={{ type: GameActionEnum.FINISH_GAME }}
					className={`${styles.button} ${styles.stop}`}
				>
					<Flag
						size={28}
						aria-hidden
					/>
					{labels.stop}
				</IntentButton>
				<IntentButton
					intent={HostIntentEnum.CONTINUE_TIER}
					action={{ type: GameActionEnum.CONTINUE_TIER }}
					className={`${styles.button} ${styles.continue}`}
				>
					<Rocket
						size={28}
						aria-hidden
					/>
					{labels.continue}
				</IntentButton>
			</div>
		</div>
	);
}
