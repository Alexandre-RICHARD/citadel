import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import { BoardGrid } from "../BoardGrid";
import { TeamBanner } from "../TeamBanner";
import styles from "./boardScene.module.scss";

type Props = { game: PublicGameFm };

// Entre deux tours : le plateau, le classement, et l'équipe qui va choisir
export function BoardScene({ game }: Props) {
	const activeTeam = game.teams.find(({ id }) => id === game.activeTeamId);
	return (
		<div className={styles.board}>
			{activeTeam !== undefined && (
				<TeamBanner
					name={activeTeam.name}
					color={activeTeam.color}
				>
					choisit un thème
				</TeamBanner>
			)}
			<div className={styles.layout}>
				<BoardGrid themes={game.themes} />
				<RankingList
					teams={game.teams}
					activeTeamId={game.activeTeamId}
					large
				/>
			</div>
		</div>
	);
}
