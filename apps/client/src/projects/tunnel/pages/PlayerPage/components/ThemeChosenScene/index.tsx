import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { ThemeTile } from "../../../../components/ThemeTile";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import type { SceneOf } from "../../sceneOf.type";
import { ExtremeAnnouncement } from "../ExtremeAnnouncement";
import { TeamBanner } from "../TeamBanner";
import { ThemeProgress } from "../ThemeProgress";
import styles from "./themeChosenScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.THEME_CHOSEN> };

// Le thème choisi : sa cagnotte, le niveau de la question qui arrive, jamais son énoncé. Une question extrême
// s'annonce d'abord en grand
export function ThemeChosenScene({ game, scene }: Props) {
	const theme = game.themes.find(({ id }) => id === scene.themeId);
	const team = game.teams.find(({ id }) => id === scene.teamId);
	if (theme === undefined || team === undefined) return null;
	const attempt = formatAttempt(scene.attempt);

	return (
		<div className={styles.scene}>
			{scene.difficulty === DifficultyEnum.EXTREME && <ExtremeAnnouncement />}
			<TeamBanner
				name={team.name}
				color={team.color}
			/>
			<div className={styles.theme}>
				<ThemeTile
					icon={theme.icon}
					color={theme.color}
					size={3}
					unit="em"
				/>
				<h1 className={styles.name}>{theme.name}</h1>
			</div>
			<ThemeProgress
				validatedPoints={theme.validatedPoints}
				pot={theme.pot}
				remainingPoints={theme.remainingPoints}
				hue="var(--active-team)"
			/>
			<div className={styles.facts}>
				<div className={styles.fact}>
					<DifficultyArches
						difficulty={scene.difficulty}
						size={4}
						unit="em"
						label={difficultyLabels[scene.difficulty]}
					/>
					<span className={styles.factValue}>
						{difficultyLabels[scene.difficulty]}
					</span>
					{attempt !== null && (
						<span className={styles.attempt}>{attempt}</span>
					)}
				</div>
				<div className={styles.fact}>
					<span className={styles.factLabel}>Cagnotte</span>
					<span className={`${styles.factValue} ${styles.pot}`}>
						{scene.pot}
					</span>
				</div>
			</div>
		</div>
	);
}
