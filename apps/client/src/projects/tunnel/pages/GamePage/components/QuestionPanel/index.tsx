import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { Ban, Eye, SkipForward } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { Markdown } from "../../../../components/Markdown";
import { QuestionTimer } from "../../../../components/QuestionTimer";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import { useHostIntent } from "../../intent/useHostIntent";
import { IntentButton } from "../IntentButton";
import { JudgeButtons } from "../JudgeButtons";
import { TimerControls } from "../TimerControls";
import styles from "./questionPanel.module.scss";

type Props = { game: HostGameFm; play: NonNullable<HostGameFm["play"]> };

/**
 * La question en cours, vue du présentateur : il lit tout (énoncé, réponse, note privée) avant de l'afficher. Une
 * fois affichée, le chrono tourne et les boutons de jugement apparaissent
 */
export function QuestionPanel({ game, play }: Props) {
	const { busy, confirm } = useHostIntent();
	const theme = game.themes.find(({ id }) => id === play.themeId);
	const question = theme?.questions.find(({ id }) => id === play.questionId);
	const activeTeam = game.teams.find(({ id }) => id === play.activeTeamId);
	const { hue } = useTunnelColor(
		activeTeam?.color ?? theme?.color ?? TunnelColorEnum.TEAL,
	);
	if (theme === undefined || question === undefined) return null;

	const isShown = play.phase === TurnPhaseEnum.QUESTION_SHOWN;
	const attempt = formatAttempt(question.attemptCount + (isShown ? 0 : 1));

	return (
		<div className={styles.panel}>
			<div className={styles.heading}>
				<ThemeTile
					icon={theme.icon}
					color={theme.color}
					size={4.4}
				/>
				<div className={styles.headingText}>
					<span className={styles.theme}>{theme.name}</span>
					<span className={styles.meta}>
						{difficultyLabels[question.difficulty]} · {question.points} pt
						{question.points > 1 ? "s" : ""} · en jeu{" "}
						{theme.pot + question.points}
						{attempt !== null && ` · ${attempt}`}
					</span>
				</div>
				<DifficultyArches
					difficulty={question.difficulty}
					size={4}
					label={difficultyLabels[question.difficulty]}
				/>
			</div>

			{isShown && play.timer !== null && (
				<div className={styles.timer}>
					<QuestionTimer
						key={`${play.timer.endsAtMs}-${play.timer.pausedRemainingMs ?? "run"}`}
						timer={play.timer}
						hue={hue}
					/>
					<TimerControls isPaused={play.timer.pausedRemainingMs !== null} />
				</div>
			)}

			<div className={styles.card}>
				<p className={styles.label}>Énoncé</p>
				<p className={styles.statement}>{question.statement}</p>
				<p className={styles.label}>Réponse</p>
				<p className={styles.answer}>{question.answer}</p>
				{question.explanation !== null && (
					<details className={styles.details}>
						<summary>Explication</summary>
						<Markdown>{question.explanation}</Markdown>
					</details>
				)}
				{question.hostNote !== null && (
					<p className={styles.hostNote}>
						<strong>Note privée : </strong>
						{question.hostNote}
					</p>
				)}
			</div>

			{isShown ? (
				<JudgeButtons
					points={question.points}
					wrongForbidden={play.wrongForbidden}
				/>
			) : (
				<IntentButton
					intent={HostIntentEnum.SHOW_QUESTION}
					action={{ type: GameActionEnum.SHOW_QUESTION }}
					className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.show}`}
				>
					<Eye
						size={26}
						aria-hidden
					/>
					Afficher la question
				</IntentButton>
			)}

			<div className={styles.rare}>
				{isShown && (
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={busy}
						onClick={() =>
							confirm({
								dialog: HostDialogEnum.CANCEL_QUESTION,
								action: { type: GameActionEnum.CANCEL_QUESTION },
							})
						}
					>
						<Ban
							size={18}
							aria-hidden
						/>
						Annuler la question
					</button>
				)}
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					disabled={busy}
					onClick={() =>
						confirm({
							dialog: HostDialogEnum.PASS_TURN,
							action: { type: GameActionEnum.PASS_TURN },
							teamId: play.activeTeamId,
						})
					}
				>
					<SkipForward
						size={18}
						aria-hidden
					/>
					Passer le tour
				</button>
			</div>
		</div>
	);
}
