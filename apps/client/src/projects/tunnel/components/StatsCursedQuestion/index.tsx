import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { TeamChip } from "../TeamChip";
import styles from "./statsCursedQuestion.module.scss";

type Props = {
	question: NonNullable<GameStatsFm["cursedQuestion"]>;
	teams: readonly StatsTeam[];
	themes: GameStatsFm["themes"];
};

// La question qui a fait tomber le plus d'équipes, et leurs noms
export function StatsCursedQuestion({ question, teams, themes }: Props) {
	const theme = themes.find(({ id }) => id === question.themeId);
	return (
		<div className={styles.question}>
			<span
				className={styles.emoji}
				aria-hidden
			>
				👻
			</span>
			<p className={styles.meta}>
				{theme?.name} · {difficultyLabels[question.difficulty]}
			</p>
			<p className={styles.statement}>{question.statement}</p>
			<p className={styles.answer}>
				{question.answer ?? "Personne n’a trouvé : la réponse reste secrète"}
			</p>
			<p className={styles.meta}>Elle a fait tomber</p>
			<ul className={styles.teams}>
				{teams
					.filter(({ id }) => question.fallenTeamIds.includes(id))
					.map((team) => (
						<li key={team.id}>
							<TeamChip
								name={team.name}
								color={team.color}
								solid
							/>
						</li>
					))}
			</ul>
		</div>
	);
}
