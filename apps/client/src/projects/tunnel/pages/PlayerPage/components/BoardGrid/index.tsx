import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { Flame } from "lucide-react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { ThemeTile } from "../../../../components/ThemeTile";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { ThemeProgress } from "../ThemeProgress";
import styles from "./boardGrid.module.scss";

// Au-delà, une cagnotte vaut d'être signalée : la salle sait où se trouve le gros lot
const BIG_POT = 7;

type Props = {
	themes: PublicGameFm["themes"];
	// Le thème à entourer (celui que l'équipe vient de choisir)
	highlightedThemeId?: number | null;
};

// Les thèmes du plateau : avancement, cagnotte, questions restantes ; un thème terminé est grisé
export function BoardGrid({ themes, highlightedThemeId = null }: Props) {
	return (
		<ul className={styles.grid}>
			{themes.map((theme) => {
				const attempt = formatAttempt(theme.currentAttempt);
				const validatedCount = theme.questions.filter(
					({ state }) => state === QuestionStateEnum.VALIDATED,
				).length;
				return (
					<li
						key={theme.id}
						className={styles.theme}
						data-completed={theme.isCompleted || undefined}
						data-highlighted={theme.id === highlightedThemeId || undefined}
					>
						<div className={styles.top}>
							<ThemeTile
								icon={theme.icon}
								color={theme.color}
								size={1.6}
								unit="em"
							/>
							<span className={styles.name}>{theme.name}</span>
						</div>
						<ThemeProgress
							validatedPoints={theme.validatedPoints}
							pot={theme.pot}
							remainingPoints={theme.remainingPoints}
						/>
						<div className={styles.meta}>
							<span>
								{theme.isCompleted
									? "Terminé"
									: `${validatedCount}/${theme.questionCount} validées`}
							</span>
							{theme.pot > 0 && (
								<span
									className={styles.pot}
									data-big={theme.pot >= BIG_POT || undefined}
								>
									{theme.pot >= BIG_POT && (
										<Flame
											className={styles.flame}
											aria-hidden
										/>
									)}
									{theme.pot >= BIG_POT ? "Grosse cagnotte " : "Cagnotte "}
									{theme.pot}
								</span>
							)}
							{attempt !== null && !theme.isCompleted && (
								<span className={styles.attempt}>{attempt}</span>
							)}
						</div>
					</li>
				);
			})}
		</ul>
	);
}
