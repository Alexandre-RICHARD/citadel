import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { Arches } from "../../../../components/Arches";
import { ThemeTile } from "../../../../components/ThemeTile";
import { findCurrentQuestion } from "../../../../helper/game/findCurrentQuestion";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import styles from "./chooseThemePanel.module.scss";

type Props = { game: HostGameFm };

// L'équipe annonce son thème à voix haute, le présentateur le touche. Un thème terminé est grisé
export function ChooseThemePanel({ game }: Props) {
	const playAction = usePlayAction(game.id);

	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>Choisir le thème de l’équipe</h2>
			<ul className={styles.grid}>
				{game.themes.map((theme) => {
					const current = findCurrentQuestion(theme.questions);
					const attempt =
						current === undefined
							? null
							: formatAttempt(current.attemptCount + 1);
					return (
						<li key={theme.id}>
							<button
								type="button"
								className={styles.theme}
								disabled={theme.isCompleted || playAction.isPending}
								onClick={() =>
									playAction.mutate({
										type: GameActionEnum.CHOOSE_THEME,
										gameThemeId: theme.id,
									})
								}
							>
								<ThemeTile
									icon={theme.icon}
									color={theme.color}
									size={4.4}
								/>
								<span className={styles.text}>
									<span className={styles.name}>{theme.name}</span>
									<span className={styles.meta}>
										{theme.isCompleted
											? "Terminé"
											: `${theme.questions.filter(({ state }) => state === QuestionStateEnum.TO_PLAY).length} à jouer`}
										{theme.pot > 0 && (
											<span className={styles.pot}>
												{" "}
												· cagnotte {theme.pot}
											</span>
										)}
										{attempt !== null && ` · ${attempt}`}
									</span>
								</span>
								{current !== undefined && (
									<Arches
										lit={current.difficulty}
										size={3.2}
									/>
								)}
							</button>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
