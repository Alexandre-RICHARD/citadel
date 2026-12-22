import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { tierRules } from "@citadel/specs/src/projects/tunnel/helper/game/tierRules";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { Confetti } from "../../../../components/Confetti";
import { RankingList } from "../../../../components/RankingList";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import styles from "./tierReachedScene.module.scss";

// Les effets montent d'un cran à chaque palier
const TIER_CONFETTI = [30, 70, 120, 180];

type Props = {
	game: PublicGameFm;
	scene: SceneOf<SceneEnum.TIER_REACHED>;
	// Le bouton que le présentateur vient de toucher, illuminé pendant la seconde d'intention
	touched: HostIntentEnum | null;
};

/**
 * Le menu d'un palier : l'équipe en tête, le classement, et les deux choix que les joueurs annoncent à voix haute. Les
 * effets montent d'un cran à chaque palier (data-level)
 */
export function TierReachedScene({ game, scene, touched }: Props) {
	const team = game.teams.find(({ id }) => id === scene.teamId);
	const labels = tierRules.labels[scene.tierIndex] ?? tierRules.labels[0];

	return (
		<div
			className={styles.scene}
			data-level={scene.tierIndex}
		>
			<Confetti
				count={TIER_CONFETTI[scene.tierIndex] ?? TIER_CONFETTI.at(-1) ?? 0}
			/>
			{team !== undefined && (
				<TeamBanner
					name={team.name}
					color={team.color}
				>
					atteint {scene.target} points
				</TeamBanner>
			)}
			<h1 className={styles.title}>Palier {scene.percent} %</h1>
			<div className={styles.layout}>
				<RankingList
					teams={game.teams}
					large
				/>
				<div className={styles.choices}>
					<p
						className={`${styles.choice} ${styles.continue}`}
						data-touched={touched === HostIntentEnum.CONTINUE_TIER || undefined}
					>
						{labels.continue}
					</p>
					<p
						className={`${styles.choice} ${styles.stop}`}
						data-touched={touched === HostIntentEnum.ACCEPT_END || undefined}
					>
						{labels.stop}
					</p>
				</div>
			</div>
		</div>
	);
}
