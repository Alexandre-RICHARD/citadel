import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { Check, ImageDown } from "lucide-react";
import { Suspense, useState } from "react";
import { useParams } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import type { RecapFm } from "../../api/model/recapFm.type";
import { useRecap } from "../../api/recap/useRecap";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { Markdown } from "../../components/Markdown";
import { RankingList } from "../../components/RankingList";
import { StatsViewer } from "../../components/StatsViewer";
import { ThemeTile } from "../../components/ThemeTile";
import globalStyles from "../../globalStyles.module.scss";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import { downloadBlob } from "../../helper/recap/downloadBlob";
import { drawRecapImage } from "../../helper/recap/drawRecapImage";
import { toFileName } from "../../helper/recap/toFileName";
import { buildStatsSlides } from "../../helper/stats/buildStatsSlides";
import styles from "./recapPage.module.scss";

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

type Props = { recap: RecapFm };

function RecapThemes({ recap }: Props) {
	return (
		<section className={styles.section}>
			<h2 className={styles.sectionTitle}>Les questions validées</h2>
			{recap.themes.map((theme) => (
				<article
					key={theme.id}
					className={styles.theme}
				>
					<h3 className={styles.themeTitle}>
						<ThemeTile
							icon={theme.icon}
							color={theme.color}
							size={3.6}
						/>
						{theme.name}
						<span className={styles.count}>
							{theme.questions.length} / {theme.questionCount}
						</span>
					</h3>
					{theme.questions.length === 0 ? (
						<p className={globalStyles.emptyState}>Aucune question validée.</p>
					) : (
						<ol className={styles.questions}>
							{theme.questions.map((question) => {
								const team = recap.teams.find(
									({ id }) => id === question.validatedByTeamId,
								);
								return (
									<li
										key={question.number}
										className={styles.question}
									>
										<p className={styles.meta}>
											Question {question.number} ·{" "}
											{difficultyLabels[question.difficulty]} ·{" "}
											{question.pointsAwarded} pt
											{question.pointsAwarded > 1 ? "s" : ""} pour{" "}
											{team?.name ?? "une équipe"}
										</p>
										<p className={styles.statement}>{question.statement}</p>
										<p className={styles.answer}>
											<Check
												size={18}
												aria-hidden
											/>
											{question.answer}
										</p>
										{question.explanation !== null && (
											<Markdown>{question.explanation}</Markdown>
										)}
									</li>
								);
							})}
						</ol>
					)}
				</article>
			))}
		</section>
	);
}

// Les stats du défilé, à revoir à son rythme ; sans le classement, déjà juste au-dessus
function RecapStats({ recap }: Props) {
	const [index, setIndex] = useState(0);
	return (
		<section className={styles.section}>
			<h2 className={styles.sectionTitle}>Les stats</h2>
			<StatsViewer
				slides={buildStatsSlides(recap.stats).slice(1)}
				index={index}
				onChange={setIndex}
				teams={recap.teams.map((team) => ({ ...team, playOrder: team.rank }))}
				themes={recap.stats.themes}
			/>
		</section>
	);
}

function RecapContent({ token }: { token: string }) {
	const recap = useRecap(token);
	const [isDrawing, setIsDrawing] = useState(false);
	const winners = recap.teams.filter(({ id }) =>
		recap.winnerTeamIds.includes(id),
	);

	return (
		<>
			<header className={styles.header}>
				<p className={styles.kicker}>
					Récapitulatif · {DATE_FORMAT.format(new Date(recap.lockedAt))}
					{recap.isTest && " · partie de test"}
				</p>
				<h1 className={styles.title}>{recap.name}</h1>
				{winners.length > 0 && (
					<p className={styles.winner}>
						Victoire de {winners.map(({ name }) => name).join(" et ")}
					</p>
				)}
			</header>
			<section className={styles.section}>
				<div className={styles.sectionHead}>
					<h2 className={styles.sectionTitle}>Classement officiel</h2>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={isDrawing}
						onClick={() => {
							setIsDrawing(true);
							void drawRecapImage(recap)
								.then((blob) =>
									downloadBlob(blob, toFileName(recap.name, "png")),
								)
								.finally(() => setIsDrawing(false));
						}}
					>
						<ImageDown
							size={18}
							aria-hidden
						/>
						Télécharger en image
					</button>
				</div>
				<RankingList
					teams={recap.teams.map((team) => ({
						...team,
						playOrder: team.rank,
					}))}
				/>
				<ul className={styles.members}>
					{recap.teams
						.filter(({ members }) => members.length > 0)
						.map((team) => (
							<li key={team.id}>
								<strong>{team.name}</strong> : {team.members.join(", ")}
							</li>
						))}
				</ul>
			</section>
			<RecapStats recap={recap} />
			<RecapThemes recap={recap} />
		</>
	);
}

/**
 * Le récapitulatif d'une partie verrouillée, par son lien permanent, sans compte : le classement officiel, les
 * stats (tout ce bilan aussi en une image), et chaque thème avec ses questions validées et leurs réponses. Les membres n'y figurent que par leur initiale
 */
export function RecapPage() {
	const token = useParams().token ?? "";
	return (
		<main className={styles.page}>
			<QueryErrorBoundary
				actionLabel="afficher le récapitulatif"
				errorReasons={tunnelErrorReasons}
			>
				<Suspense
					fallback={
						<Skeleton label="Chargement du récapitulatif…">
							<div className={styles.placeholder} />
						</Skeleton>
					}
				>
					<RecapContent token={token} />
				</Suspense>
			</QueryErrorBoundary>
		</main>
	);
}
