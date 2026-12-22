import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { Eye } from "lucide-react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { Arches } from "../../../../components/Arches";
import { Markdown } from "../../../../components/Markdown";
import { QuestionTimer } from "../../../../components/QuestionTimer";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import { JudgeButtons } from "../JudgeButtons";
import styles from "./questionPanel.module.scss";

type Props = { game: HostGameFm; play: NonNullable<HostGameFm["play"]> };

/**
 * La question en cours, vue du présentateur : il lit tout (énoncé, réponse, note privée) avant de l'afficher. Une
 * fois affichée, le chrono tourne et les boutons de jugement apparaissent
 */
export function QuestionPanel({ game, play }: Props) {
	const playAction = usePlayAction(game.id);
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
				<Arches
					lit={question.difficulty}
					size={4}
					color={hue}
					label={difficultyLabels[question.difficulty]}
				/>
			</div>

			{isShown && game.settings.timerEnabled && play.shownAtMs !== null && (
				<QuestionTimer
					key={play.shownAtMs}
					endsAtMs={play.shownAtMs + question.timerSeconds * 1000}
					durationSeconds={question.timerSeconds}
					hue={hue}
				/>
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
					gameId={game.id}
					points={question.points}
					wrongForbidden={play.wrongForbidden}
				/>
			) : (
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.show}`}
					disabled={playAction.isPending}
					onClick={() =>
						playAction.mutate({ type: GameActionEnum.SHOW_QUESTION })
					}
				>
					<Eye
						size={26}
						aria-hidden
					/>
					Afficher la question
				</button>
			)}
		</div>
	);
}
