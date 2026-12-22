import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { Arches } from "../../../../components/Arches";
import { QuestionTimer } from "../../../../components/QuestionTimer";
import { ThemeTile } from "../../../../components/ThemeTile";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import { ThemeProgress } from "../ThemeProgress";
import styles from "./questionScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.QUESTION> };

// La question posée : l'énoncé en très grand, les points en jeu, le chrono à la couleur de l'équipe
export function QuestionScene({ game, scene }: Props) {
	const theme = game.themes.find(({ id }) => id === scene.themeId);
	const team = game.teams.find(({ id }) => id === scene.teamId);
	if (theme === undefined || team === undefined) return null;
	const attempt = formatAttempt(scene.attempt);

	return (
		<div className={styles.scene}>
			<TeamBanner
				name={team.name}
				color={team.color}
			>
				{scene.pointsAtStake} point{scene.pointsAtStake > 1 ? "s" : ""} en jeu
			</TeamBanner>
			<div className={styles.meta}>
				<ThemeTile
					icon={theme.icon}
					color={theme.color}
					size={1.4}
					unit="em"
				/>
				<span className={styles.theme}>{theme.name}</span>
				<Arches
					lit={scene.difficulty}
					size={1.6}
					unit="em"
					color="var(--active-team)"
					label={difficultyLabels[scene.difficulty]}
				/>
				<span>
					{difficultyLabels[scene.difficulty]} · {scene.points} pt
					{scene.points > 1 ? "s" : ""}
				</span>
				{attempt !== null && <span className={styles.attempt}>{attempt}</span>}
			</div>
			<p className={styles.statement}>{scene.statement}</p>
			{scene.timer !== null && (
				<QuestionTimer
					key={scene.timer.endsAtMs}
					endsAtMs={scene.timer.endsAtMs}
					durationSeconds={scene.timer.durationSeconds}
					hue="var(--active-team)"
					withSound
					large
				/>
			)}
			<ThemeProgress
				validatedPoints={theme.validatedPoints}
				pot={theme.pot}
				remainingPoints={theme.remainingPoints}
				hue="var(--active-team)"
			/>
		</div>
	);
}
