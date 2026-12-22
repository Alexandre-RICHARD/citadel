import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { rankTeams } from "../../helper/game/rankTeams";
import { TeamChip } from "../TeamChip";
import styles from "./rankingList.module.scss";

type RankedTeam = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
	score: number;
	adjustments: { points: number; reason: string }[];
};

type Props = {
	teams: readonly RankedTeam[];
	activeTeamId?: number | null;
	large?: boolean;
};

function formatAdjustment(points: number): string {
	return points > 0 ? `+${points}` : String(points);
}

// Le classement : rang, équipe, score, et les ajustements du présentateur avec leur motif
export function RankingList({
	teams,
	activeTeamId = null,
	large = false,
}: Props) {
	return (
		<ol
			className={styles.list}
			data-large={large || undefined}
		>
			{rankTeams(teams).map((team) => (
				<li
					key={team.id}
					className={styles.row}
					data-active={team.id === activeTeamId || undefined}
				>
					<span className={styles.rank}>{team.rank}</span>
					<span className={styles.team}>
						<TeamChip
							name={team.name}
							color={team.color}
						/>
						{team.adjustments.length > 0 && (
							<span className={styles.adjustments}>
								{team.adjustments
									.map(
										({ points, reason }) =>
											`${formatAdjustment(points)} ${reason}`,
									)
									.join(" · ")}
							</span>
						)}
					</span>
					<span className={styles.score}>{team.score}</span>
				</li>
			))}
		</ol>
	);
}
