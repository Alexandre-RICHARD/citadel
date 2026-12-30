import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { rankTeams } from "../../helper/game/rankTeams";
import { computeRaceScale } from "../../helper/stats/computeRaceScale";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { useTunnelColor } from "../../hooks/useTunnelColor";
import { TeamChip } from "../TeamChip";
import styles from "./statsRace.module.scss";

type Race = GameStatsFm["scoreRace"];

type Props = { race: Race; teams: readonly StatsTeam[] };

type LineProps = {
	team: StatsTeam;
	scores: readonly number[];
	scale: ReturnType<typeof computeRaceScale>;
};

// Le graphique s'étire à la place disponible : ses positions vont de 0 à 100 dans les deux sens
const SIZE = 100;

// Un score ne change qu'à la fin d'un tour : la courbe avance en escalier
function buildPath(
	scores: readonly number[],
	{ x, y }: LineProps["scale"],
): string {
	return scores
		.map((score, turn) =>
			turn === 0
				? `M${x(0) * SIZE} ${y(score) * SIZE}`
				: `H${x(turn) * SIZE}V${y(score) * SIZE}`,
		)
		.join("");
}

function RaceLine({ team, scores, scale }: LineProps) {
	const { hue } = useTunnelColor(team.color);
	return (
		<path
			className={styles.line}
			d={buildPath(scores, scale)}
			stroke={hue}
		>
			<title>{`${team.name} : ${scores.at(-1) ?? 0} points`}</title>
		</path>
	);
}

// Le score de chaque équipe, tour après tour ; la légende les range comme le classement
export function StatsRace({ race, teams }: Props) {
	const scale = computeRaceScale(race);
	const ranked = rankTeams(teams);
	return (
		<div className={styles.race}>
			<div className={styles.chart}>
				<div className={styles.plot}>
					{scale.ticks.map((tick) => (
						<span
							key={tick}
							className={styles.tick}
							style={{ top: `${scale.y(tick) * SIZE}%` }}
						>
							{tick}
						</span>
					))}
					<svg
						viewBox={`0 0 ${SIZE} ${SIZE}`}
						preserveAspectRatio="none"
						role="img"
						aria-label={`Course aux points en ${scale.turnCount} étapes. Arrivée : ${ranked.map(({ name, score }) => `${name} ${score}`).join(", ")}`}
					>
						{scale.ticks.map((tick) => (
							<line
								key={tick}
								className={styles.grid}
								x1={0}
								x2={SIZE}
								y1={scale.y(tick) * SIZE}
								y2={scale.y(tick) * SIZE}
							/>
						))}
						{/* La première du classement se dessine en dernier, au-dessus des autres */}
						{ranked.toReversed().map((team) => (
							<RaceLine
								key={team.id}
								team={team}
								scores={
									race.find(({ teamId }) => teamId === team.id)?.scores ?? []
								}
								scale={scale}
							/>
						))}
					</svg>
				</div>
				<p className={styles.axis}>
					<span>Départ</span>
					<span>Arrivée</span>
				</p>
			</div>
			<ul className={styles.legend}>
				{ranked.map((team) => (
					<li
						key={team.id}
						className={styles.team}
					>
						<TeamChip
							name={team.name}
							color={team.color}
						/>
						<span className={styles.score}>{team.score}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
