import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { Trophy } from "lucide-react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { Arches } from "../../../../components/Arches";
import { Confetti } from "../../../../components/Confetti";
import { RankingList } from "../../../../components/RankingList";
import { TeamChip } from "../../../../components/TeamChip";
import type { SceneOf } from "../../sceneOf.type";
import styles from "./victoryScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.VICTORY> };

// Le résultat verrouillé : la ou les équipes gagnantes, puis le classement final
export function VictoryScene({ game, scene }: Props) {
	const winners = game.teams.filter(({ id }) =>
		scene.winnerTeamIds.includes(id),
	);

	return (
		<div className={styles.scene}>
			<Confetti count={180} />
			<div className={styles.hero}>
				<Arches
					lit={4}
					size={5}
					unit="em"
				/>
				<Trophy
					className={styles.trophy}
					aria-hidden
				/>
				<p className={styles.label}>
					{winners.length > 1 ? "Victoire partagée" : "Victoire"}
				</p>
				<div className={styles.winners}>
					{winners.map((team) => (
						<TeamChip
							key={team.id}
							name={team.name}
							color={team.color}
							solid
						/>
					))}
				</div>
			</div>
			<RankingList
				teams={game.teams}
				large
			/>
		</div>
	);
}
