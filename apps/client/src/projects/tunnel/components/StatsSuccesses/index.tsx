import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { difficulties } from "../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { useTunnelColor } from "../../hooks/useTunnelColor";
import { TeamChip } from "../TeamChip";
import styles from "./statsSuccesses.module.scss";

type Success = GameStatsFm["successes"][number];

type Props = {
	successes: readonly Success[];
	teams: readonly StatsTeam[];
};

type CellProps = { team: StatsTeam; success: Success | undefined };

function SuccessCell({ team, success }: CellProps) {
	const { hue } = useTunnelColor(team.color);
	if (success === undefined || success.answerCount === 0)
		return <td className={styles.empty}>—</td>;
	const { correctCount, answerCount } = success;
	return (
		<td>
			<span className={styles.result}>
				<span className={styles.count}>
					{correctCount} / {answerCount}
				</span>
				<span
					className={styles.track}
					aria-hidden
				>
					<span
						className={styles.fill}
						style={{
							width: `${(correctCount / answerCount) * 100}%`,
							background: hue,
						}}
					/>
				</span>
			</span>
		</td>
	);
}

// Les réponses justes de chaque équipe, par niveau, sur celles qu'elle a données
export function StatsSuccesses({ successes, teams }: Props) {
	return (
		<div className={styles.wrapper}>
			<table className={styles.table}>
				<thead>
					<tr>
						<th scope="col">Équipe</th>
						{difficulties.map((difficulty) => (
							<th
								key={difficulty}
								scope="col"
							>
								{difficultyLabels[difficulty]}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{teams.map((team) => (
						<tr key={team.id}>
							<th scope="row">
								<TeamChip
									name={team.name}
									color={team.color}
								/>
							</th>
							{difficulties.map((difficulty) => (
								<SuccessCell
									key={difficulty}
									team={team}
									success={successes.find(
										(success) =>
											success.teamId === team.id &&
											success.difficulty === difficulty,
									)}
								/>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
