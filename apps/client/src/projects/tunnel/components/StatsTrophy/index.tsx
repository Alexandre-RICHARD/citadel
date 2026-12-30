import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { describeTrophyWinner } from "../../helper/stats/describeTrophyWinner";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { trophyTexts } from "../../helper/stats/trophyTexts";
import { TeamChip } from "../TeamChip";
import styles from "./statsTrophy.module.scss";

type Props = {
	trophy: GameStatsFm["trophies"][number];
	teams: readonly StatsTeam[];
	themes: GameStatsFm["themes"];
};

// Un trophée et ses gagnantes, l'exploit sous chaque nom
export function StatsTrophy({ trophy, teams, themes }: Props) {
	return (
		<div className={styles.trophy}>
			<span
				className={styles.emoji}
				aria-hidden
			>
				{trophyTexts[trophy.type].emoji}
			</span>
			<ul
				className={styles.winners}
				data-crowded={trophy.winners.length > 3 || undefined}
			>
				{trophy.winners.map((winner) => {
					const team = teams.find(({ id }) => id === winner.teamId);
					return (
						team !== undefined && (
							<li
								key={team.id}
								className={styles.winner}
							>
								<span className={styles.name}>
									<TeamChip
										name={team.name}
										color={team.color}
										solid
									/>
								</span>
								<span>
									{describeTrophyWinner(trophy.type, winner, { teams, themes })}
								</span>
							</li>
						)
					);
				})}
			</ul>
		</div>
	);
}
