import { useMyGames } from "../../../../api/game/useMyGames";
import globalStyles from "../../../../globalStyles.module.scss";
import { GameCard } from "../GameCard";
import styles from "./gameList.module.scss";

export function GameList() {
	const games = useMyGames();
	if (games.length === 0)
		return (
			<p className={globalStyles.emptyState}>
				Aucune partie pour l’instant. La première se prépare en quelques
				minutes.
			</p>
		);

	return (
		<ul className={styles.list}>
			{games.map((game) => (
				<GameCard
					key={game.id}
					game={game}
				/>
			))}
		</ul>
	);
}
