import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import { BoardGrid } from "../BoardGrid";
import { TeamBanner } from "../TeamBanner";
import styles from "./boardScene.module.scss";

// hoveredThemeId : le thème que le présentateur vient de toucher pour l'équipe qui hésite
type Props = { game: PublicGameFm; hoveredThemeId?: number | null };

// Entre deux tours : le plateau, le classement, et l'équipe qui va choisir
export function BoardScene({ game, hoveredThemeId = null }: Props) {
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
				<div className={styles.themes}>
					<BoardGrid
						themes={game.themes}
						highlightedThemeId={hoveredThemeId}
					/>
				</div>
				<RankingList
					teams={game.teams}
					activeTeamId={game.activeTeamId}
					large
				/>
			</div>
		</div>
	);
}
