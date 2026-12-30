import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { Check, Hourglass } from "lucide-react";
import { Link } from "react-router";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { formatAttempt } from "../../../../helper/game/formatAttempt";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import { buildPlayQuestionPath } from "../../../../routing/buildPlayQuestionPath";
import styles from "./homeThemeQuestions.module.scss";

type Theme = PublicGameFm["themes"][number];

type Props = { game: PublicGameFm; theme: Theme };

type RowProps = {
	game: PublicGameFm;
	theme: Theme;
	question: Theme["questions"][number];
	number: number;
	isCurrent: boolean;
};

function QuestionRow({ game, theme, question, number, isCurrent }: RowProps) {
	const team = game.teams.find(
		({ id }) =>
			id === (question.validatedByTeamId ?? question.answeredByTeamId),
	);
	const { hue } = useTunnelColor(team?.color ?? TunnelColorEnum.SLATE);

	if (question.state === QuestionStateEnum.VALIDATED)
		return (
			<li>
				<Link
					to={buildPlayQuestionPath(game.code, theme.id, number)}
					className={styles.row}
					data-state="validated"
					style={{ borderColor: hue }}
				>
					<Check
						className={styles.icon}
						style={{ color: hue }}
						aria-hidden
					/>
					<span className={styles.label}>Question {number}</span>
					<span className={styles.meta}>
						{team?.name ?? "Équipe"} · {question.pointsAwarded} pt
						{(question.pointsAwarded ?? 0) > 1 ? "s" : ""}
					</span>
				</Link>
			</li>
		);

	if (question.state === QuestionStateEnum.PENDING)
		return (
			<li>
				<Link
					to={buildPlayQuestionPath(game.code, theme.id, number)}
					className={styles.row}
					data-state="pending"
				>
					<Hourglass
						className={styles.icon}
						aria-hidden
					/>
					<span className={styles.label}>Question {number}</span>
					<span className={styles.meta}>
						{team?.name ?? "Équipe"} · en suspens
					</span>
				</Link>
			</li>
		);

	const attempt = isCurrent ? formatAttempt(theme.currentAttempt) : null;
	return (
		<li
			className={styles.row}
			data-state="toPlay"
		>
			<span
				className={styles.dot}
				aria-hidden
			/>
			<span className={styles.label}>Question {number}</span>
			<span className={styles.meta}>
				à jouer
				{attempt !== null && (
					<span className={styles.attempt}> · {attempt}</span>
				)}
			</span>
		</li>
	);
}

/**
 * Les questions d'un thème, sur l'accueil : l'état se lit à l'icône et au texte, la couleur vient en renfort. Une
 * question réussie, en suspens ou validée, s'ouvre pour relire son énoncé, sa réponse et son explication
 */
export function HomeThemeQuestions({ game, theme }: Props) {
	const currentIndex = theme.questions.findIndex(
		({ state }) => state === QuestionStateEnum.TO_PLAY,
	);
	return (
		<ol className={styles.list}>
			{theme.questions.map((question, index) => (
				<QuestionRow
					// eslint-disable-next-line react/no-array-index-key -- une question publique n'a pas d'id : sa place est son identité
					key={index}
					game={game}
					theme={theme}
					question={question}
					number={index + 1}
					isCurrent={index === currentIndex}
				/>
			))}
		</ol>
	);
}
