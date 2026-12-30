import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { countOf } from "../../helper/stats/countOf";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { useTunnelColor } from "../../hooks/useTunnelColor";
import { TeamChip } from "../TeamChip";
import { ThemeTile } from "../ThemeTile";
import styles from "./statsThemes.module.scss";

type Theme = GameStatsFm["themes"][number];

type Props = { themes: readonly Theme[]; teams: readonly StatsTeam[] };

type BankedSegmentProps = { team: StatsTeam; number: number; points: number };

function BankedSegment({ team, number, points }: BankedSegmentProps) {
	const { hue } = useTunnelColor(team.color);
	return (
		<span
			className={styles.segment}
			style={{ flexGrow: points, background: hue }}
			title={`Question ${number} · ${countOf(points, "point")} · ${team.name}`}
		/>
	);
}

// Ce que la barre montre, pour un lecteur d'écran : les points de chaque équipe dans ce thème
function describeTheme(theme: Theme, teams: readonly StatsTeam[]): string {
	return teams
		.map(({ id, name }) => ({
			name,
			points: theme.segments
				.filter(({ teamId }) => teamId === id)
				.reduce((sum, segment) => sum + segment.points, 0),
		}))
		.filter(({ points }) => points > 0)
		.map(({ name, points }) => `${name} ${points}`)
		.join(", ");
}

// À qui sont allés les points de chaque thème : un segment par question, large comme ses points
export function StatsThemes({ themes, teams }: Props) {
	const segments = themes.flatMap((theme) => theme.segments);
	const presentTeams = teams.filter(({ id }) =>
		segments.some(({ teamId }) => teamId === id),
	);
	return (
		<div className={styles.chart}>
			<ul className={styles.themes}>
				{themes.map((theme) => {
					const bankedPoints = theme.segments
						.filter(({ teamId }) => teamId !== null)
						.reduce((sum, { points }) => sum + points, 0);
					const totalPoints =
						theme.segments.reduce((sum, { points }) => sum + points, 0) +
						theme.remainingPoints;
					return (
						<li
							key={theme.id}
							className={styles.theme}
						>
							<ThemeTile
								icon={theme.icon}
								color={theme.color}
								size={1.7}
								unit="em"
							/>
							<span className={styles.name}>{theme.name}</span>
							<span
								className={styles.bar}
								role="img"
								aria-label={
									describeTheme(theme, teams) || "Aucun point encaissé"
								}
							>
								{theme.segments.map(({ number, points, teamId }) => {
									const team = teams.find(({ id }) => id === teamId);
									return team === undefined ? (
										<span
											key={number}
											className={`${styles.segment} ${styles.pending}`}
											style={{ flexGrow: points }}
											title={`Question ${number} · ${countOf(points, "point")} jamais encaissés`}
										/>
									) : (
										<BankedSegment
											key={number}
											team={team}
											number={number}
											points={points}
										/>
									);
								})}
								{theme.remainingPoints > 0 && (
									<span
										className={`${styles.segment} ${styles.remaining}`}
										style={{ flexGrow: theme.remainingPoints }}
										title={`${countOf(theme.remainingPoints, "point")} jamais pris`}
									/>
								)}
							</span>
							<span className={styles.count}>
								{bankedPoints} / {totalPoints}
							</span>
						</li>
					);
				})}
			</ul>
			<ul className={styles.legend}>
				{presentTeams.map((team) => (
					<li key={team.id}>
						<TeamChip
							name={team.name}
							color={team.color}
						/>
					</li>
				))}
				{segments.some(({ teamId }) => teamId === null) && (
					<li className={styles.legendItem}>
						<span className={`${styles.swatch} ${styles.pending}`} />
						Gagnés, jamais encaissés
					</li>
				)}
				{themes.some(({ remainingPoints }) => remainingPoints > 0) && (
					<li className={styles.legendItem}>
						<span className={`${styles.swatch} ${styles.remaining}`} />
						Jamais pris
					</li>
				)}
			</ul>
		</div>
	);
}
