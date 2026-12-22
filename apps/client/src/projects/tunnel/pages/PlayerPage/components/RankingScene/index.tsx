import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import styles from "./rankingScene.module.scss";

type Props = { game: PublicGameFm };

export function RankingScene({ game }: Props) {
	return (
		<div className={styles.scene}>
			<h1 className={styles.title}>Classement</h1>
			<RankingList
				teams={game.teams}
				large
			/>
		</div>
	);
}
