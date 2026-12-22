import { Coffee } from "lucide-react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import styles from "./pauseScene.module.scss";

type Props = { game: PublicGameFm };

// Une pause de la partie : le classement reste affiché, le jeu reprendra où il en était
export function PauseScene({ game }: Props) {
	return (
		<div className={styles.scene}>
			<div className={styles.heading}>
				<Coffee
					className={styles.icon}
					aria-hidden
				/>
				<h1 className={styles.title}>Pause</h1>
			</div>
			<RankingList
				teams={game.teams}
				large
			/>
		</div>
	);
}
