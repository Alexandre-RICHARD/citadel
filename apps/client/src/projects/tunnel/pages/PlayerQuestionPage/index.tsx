import { isGameCode } from "@citadel/specs/src/projects/tunnel/helper/gameCode/isGameCode.ts";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";

import { usePublicGame } from "../../api/play/usePublicGame";
import { Markdown } from "../../components/Markdown";
import { QuestionStatus } from "../../components/QuestionStatus";
import { ThemeTile } from "../../components/ThemeTile";
import globalStyles from "../../globalStyles.module.scss";
import { buildPlayPath } from "../../routing/buildPlayPath";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { PlayerBoundary } from "../PlayerPage/components/PlayerBoundary";
import { PlayerViewEnum } from "../PlayerPage/playerView.enum";
import { TriedPage } from "../TriedPage";
import styles from "./playerQuestionPage.module.scss";

type Props = { code: string; themeId: number; number: number };

function QuestionZone({ code, themeId, number }: Props) {
	const game = usePublicGame(code);
	const theme = game.themes.find(({ id }) => id === themeId);
	const question = theme?.questions[number - 1];
	// Le serveur ne dévoile que les questions réussies : pour une autre, l'adresse a été tapée à la main
	if (
		theme === undefined ||
		question === undefined ||
		question.statement === null
	)
		return <TriedPage code={code} />;

	return (
		<main className={styles.page}>
			<Link
				to={`${buildPlayPath(code)}?vue=${PlayerViewEnum.HOME}`}
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.back}`}
			>
				<ArrowLeft
					size={18}
					aria-hidden
				/>
				Retour à l’accueil
			</Link>
			<h1 className={styles.theme}>
				<ThemeTile
					icon={theme.icon}
					color={theme.color}
					size={3.6}
				/>
				{theme.name} · question {number}
			</h1>
			<QuestionStatus
				teams={game.teams}
				question={question}
			/>
			<p className={styles.label}>Énoncé</p>
			<p className={styles.statement}>{question.statement}</p>
			<p className={styles.label}>Réponse</p>
			<p className={styles.answer}>{question.answer}</p>
			{question.explanation !== null && (
				<>
					<p className={styles.label}>Explication</p>
					<Markdown>{question.explanation}</Markdown>
				</>
			)}
		</main>
	);
}

// Une question réussie, relue depuis l'accueil de la partie sur un téléphone
export function PlayerQuestionPage() {
	const params = useParams();
	const code = params.code?.toUpperCase() ?? "";
	if (!isGameCode(code))
		return (
			<Navigate
				to={TunnelPathEnum.PLAY}
				replace
			/>
		);
	return (
		<PlayerBoundary>
			<QuestionZone
				code={code}
				themeId={Number(params.themeId)}
				number={Number(params.number)}
			/>
		</PlayerBoundary>
	);
}
