import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { Check, SkipForward } from "lucide-react";
import { useState } from "react";

import { useSendSignal } from "../../../../api/host/useSendSignal";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { findCurrentQuestion } from "../../../../helper/game/findCurrentQuestion";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./chooseThemePanel.module.scss";

type Props = { game: HostGameFm };

/**
 * L'équipe hésite à voix haute : chaque thème touché se surligne aussi à la TV, sans rien enregistrer. Retoucher le
 * thème surligné (ou « Choisir ») le choisit. Un thème terminé est grisé
 */
export function ChooseThemePanel({ game }: Props) {
	const { busy, play, confirm } = useHostIntent();
	const sendSignal = useSendSignal(game.id);
	const [hoveredId, setHoveredId] = useState<number | null>(null);
	const hovered = game.themes.find(({ id }) => id === hoveredId);

	function choose(gameThemeId: number) {
		play({ type: GameActionEnum.CHOOSE_THEME, gameThemeId });
	}

	function touch(gameThemeId: number) {
		if (gameThemeId === hoveredId) {
			choose(gameThemeId);
			return;
		}
		setHoveredId(gameThemeId);
		sendSignal({ type: GameSignalEnum.HOVER, gameThemeId });
		// Le classement ou les règles sont restés à la TV : le plateau revient, pour que le thème touché s'y voie
		if (game.scene !== SceneEnum.BOARD)
			play({ type: GameActionEnum.SHOW_SCENE, scene: SceneEnum.BOARD });
	}

	return (
		<div className={styles.panel}>
			<h2 className={styles.title}>Choisir le thème de l’équipe</h2>
			<p className={styles.hint}>
				Toucher un thème le surligne à la TV ; le retoucher le choisit.
			</p>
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
								aria-pressed={theme.id === hoveredId}
								disabled={theme.isCompleted || busy}
								onClick={() => touch(theme.id)}
							>
								<ThemeTile
									icon={theme.icon}
									color={theme.color}
									size={3.4}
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
									<DifficultyArches
										difficulty={current.difficulty}
										size={2.6}
									/>
								)}
							</button>
						</li>
					);
				})}
			</ul>
			<div className={styles.actions}>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					disabled={busy}
					onClick={() =>
						confirm({
							dialog: HostDialogEnum.PASS_TURN,
							action: { type: GameActionEnum.PASS_TURN },
							teamId: game.play?.activeTeamId ?? null,
						})
					}
				>
					<SkipForward
						size={18}
						aria-hidden
					/>
					Passer le tour
				</button>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
					disabled={hovered === undefined || busy}
					onClick={() => {
						if (hovered !== undefined) choose(hovered.id);
					}}
				>
					<Check
						size={20}
						aria-hidden
					/>
					{hovered === undefined ? "Choisir" : `Choisir « ${hovered.name} »`}
				</button>
			</div>
		</div>
	);
}
