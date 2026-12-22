import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Printer } from "lucide-react";
import { Suspense } from "react";
import { Navigate, useParams } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { hostGameQueryOptions } from "../../api/host/hostGameQueryOptions";
import { fromHostGameDtoToHostGameFm } from "../../api/model/fromHostGameDtoToHostGameFm";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import globalStyles from "../../globalStyles.module.scss";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import styles from "./sheetPage.module.scss";

type Props = { gameId: number };

// Lue une fois, sans flux en direct : la fiche s'imprime avant la soirée, à partir de la copie figée du tirage
function Sheet({ gameId }: Props) {
	const game = useSuspenseQuery({
		...hostGameQueryOptions(gameId),
		select: fromHostGameDtoToHostGameFm,
	}).data;

	return (
		<main className={styles.sheet}>
			<header className={styles.header}>
				<div>
					<h1 className={styles.title}>{game.name}</h1>
					<p className={styles.subtitle}>Fiche de secours · code {game.code}</p>
				</div>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.print}`}
					onClick={() => window.print()}
				>
					<Printer
						size={18}
						aria-hidden
					/>
					Imprimer
				</button>
			</header>
			{game.drawnAt === null && (
				<p className={globalStyles.emptyState}>
					Le tirage n’est pas encore fait.
				</p>
			)}
			{game.themes.map((theme) => (
				<section
					key={theme.id}
					className={styles.theme}
				>
					<h2 className={styles.themeTitle}>
						{theme.icon} {theme.name}
					</h2>
					<table className={styles.table}>
						<thead>
							<tr>
								<th scope="col">#</th>
								<th scope="col">Niveau</th>
								<th scope="col">Pts</th>
								<th scope="col">Énoncé</th>
								<th scope="col">Réponse</th>
							</tr>
						</thead>
						<tbody>
							{[...theme.questions]
								.sort((a, b) => a.position - b.position)
								.map((question) => (
									<tr key={question.id}>
										<td>{question.position}</td>
										<td>{difficultyLabels[question.difficulty]}</td>
										<td>{question.points}</td>
										<td>{question.statement}</td>
										<td className={styles.answer}>{question.answer}</td>
									</tr>
								))}
						</tbody>
					</table>
				</section>
			))}
		</main>
	);
}

// La fiche de secours d'une partie : chaque thème dans l'ordre de jeu, avec niveau, énoncé, réponse et points
export function SheetPage() {
	const gameId = Number(useParams().gameId);
	if (!Number.isInteger(gameId) || gameId <= 0)
		return (
			<Navigate
				to={TunnelPathEnum.GAMES}
				replace
			/>
		);

	return (
		<QueryErrorBoundary
			actionLabel="afficher la fiche"
			errorReasons={tunnelErrorReasons}
		>
			<Suspense
				fallback={
					<Skeleton label="Chargement de la fiche…">
						<div className={styles.placeholder} />
					</Skeleton>
				}
			>
				<Sheet gameId={gameId} />
			</Suspense>
		</QueryErrorBoundary>
	);
}
