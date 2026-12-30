import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { Flame } from "lucide-react";
import { useEffect, useRef } from "react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { ThemeTile } from "../../../../components/ThemeTile";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { ThemeProgress } from "../ThemeProgress";
import styles from "./boardGrid.module.scss";

// Au-delà, une cagnotte vaut d'être signalée : la salle sait où se trouve le gros lot
const BIG_POT = 7;

// Beaucoup de thèmes : les cartes rapetissent, pour tenir sur la TV que personne ne fait défiler
function findDensity(themeCount: number): "dense" | "packed" | undefined {
	if (themeCount > 20) return "packed";
	return themeCount > 12 ? "dense" : undefined;
}

type Props = {
	themes: PublicGameFm["themes"];
	// Le thème à entourer (celui que l'équipe vient de choisir)
	highlightedThemeId?: number | null;
};

// Les thèmes du plateau : avancement, cagnotte, questions restantes ; un thème terminé est grisé
export function BoardGrid({ themes, highlightedThemeId = null }: Props) {
	const highlightedRef = useRef<HTMLLIElement>(null);
	// Le thème touché par le présentateur reste visible, même si la liste défile
	useEffect(() => {
		if (highlightedThemeId !== null)
			highlightedRef.current?.scrollIntoView({ block: "nearest" });
	}, [highlightedThemeId]);

	return (
		<ul
			className={styles.grid}
			data-density={findDensity(themes.length)}
		>
			{themes.map((theme) => {
				const attempt = formatAttempt(theme.currentAttempt);
				const validatedCount = theme.questions.filter(
					({ state }) => state === QuestionStateEnum.VALIDATED,
				).length;
				return (
					<li
						key={theme.id}
						ref={theme.id === highlightedThemeId ? highlightedRef : null}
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
