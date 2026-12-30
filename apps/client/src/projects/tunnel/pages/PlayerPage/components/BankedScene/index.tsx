import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { Confetti } from "../../../../components/Confetti";
import { TeamChip } from "../../../../components/TeamChip";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import styles from "./bankedScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.BANKED> };

// L'encaissement : les points gagnés, le nouveau score, et le vol de points si la cagnotte venait d'autres équipes
export function BankedScene({ game, scene }: Props) {
	const team = game.teams.find(({ id }) => id === scene.teamId);
	if (team === undefined) return null;
	const { points, score, stolen } = scene.bank;

	return (
		<div className={styles.scene}>
			<Confetti count={Math.min(30 + points * 10, 160)} />
			<TeamBanner
				name={team.name}
				color={team.color}
			>
				encaisse
			</TeamBanner>
			<p className={styles.points}>+{points}</p>
			<p className={styles.score}>Nouveau score : {score}</p>
			{stolen.length > 0 && (
				<div className={styles.stolen}>
					<h2 className={styles.stolenTitle}>Vol de points</h2>
					<ul className={styles.stolenList}>
						{stolen.map((theft) => {
							const victim = game.teams.find(({ id }) => id === theft.teamId);
							return (
								victim !== undefined && (
									<li key={theft.teamId}>
										{theft.points} pris à{" "}
										<TeamChip
											name={victim.name}
											color={victim.color}
											dotLast
										/>
									</li>
								)
							);
						})}
					</ul>
				</div>
			)}
		</div>
	);
}
