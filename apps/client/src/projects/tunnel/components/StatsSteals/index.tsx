import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { countOf } from "../../helper/stats/countOf";
import { groupStealsByThief } from "../../helper/stats/groupStealsByThief";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { TeamChip } from "../TeamChip";
import styles from "./statsSteals.module.scss";

type Props = {
	steals: GameStatsFm["steals"];
	teams: readonly StatsTeam[];
};

// Un avis de recherche par voleuse, avec son butin et ses victimes ; les équipes honnêtes ont droit à leur auréole
export function StatsSteals({ steals, teams }: Props) {
	const thieves = groupStealsByThief(steals);
	const honestTeams = teams.filter(
		({ id }) => !thieves.some(({ teamId }) => teamId === id),
	);
	return (
		<div className={styles.steals}>
			<ul className={styles.posters}>
				{thieves.map(({ teamId, loot, victims }) => {
					const thief = teams.find(({ id }) => id === teamId);
					if (thief === undefined) return null;
					return (
						<li
							key={teamId}
							className={styles.poster}
						>
							<span className={styles.wanted}>Wanted</span>
							<TeamChip
								name={thief.name}
								color={thief.color}
								solid
							/>
							<span className={styles.loot}>💰 {countOf(loot, "point")}</span>
							<ul className={styles.victims}>
								{victims.map((victim) => {
									const team = teams.find(({ id }) => id === victim.teamId);
									return (
										team !== undefined && (
											<li
												key={victim.teamId}
												className={styles.victim}
											>
												<span className={styles.points}>{victim.points}</span>
												<span className={styles.from}>pris à</span>
												<TeamChip
													name={team.name}
													color={team.color}
												/>
											</li>
										)
									);
								})}
							</ul>
						</li>
					);
				})}
			</ul>
			{honestTeams.length > 0 && (
				<p className={styles.honest}>
					😇 Mains propres : {honestTeams.map(({ name }) => name).join(", ")}
				</p>
			)}
		</div>
	);
}
