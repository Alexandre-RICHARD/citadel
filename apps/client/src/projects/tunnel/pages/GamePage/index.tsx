import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { Suspense } from "react";
import { Navigate, useParams } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { useHostGame } from "../../api/host/useHostGame";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { GameSetup } from "./components/GameSetup";
import { HostConsole } from "./components/HostConsole";
import styles from "./gamePage.module.scss";

type Props = { gameId: number };

// Le brouillon se prépare ; dès le lancement, la même adresse devient la console de jeu
function GameZone({ gameId }: Props) {
	const game = useHostGame(gameId);
	if (game.status !== GameStatusEnum.DRAFT) return <HostConsole game={game} />;
	return (
		<>
			<TopBar
				back={{ to: TunnelPathEnum.GAMES, label: "Retour à mes parties" }}
			/>
			<main className={globalStyles.page}>
				<h1 className={globalStyles.pageTitle}>{game.name}</h1>
				<GameSetup game={game} />
			</main>
		</>
	);
}

export function GamePage() {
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
			actionLabel="afficher la partie"
			errorReasons={tunnelErrorReasons}
		>
			<Suspense
				fallback={
					<main className={globalStyles.page}>
						<Skeleton label="Chargement de la partie…">
							<div className={styles.placeholder} />
						</Skeleton>
					</main>
				}
			>
				<GameZone gameId={gameId} />
			</Suspense>
		</QueryErrorBoundary>
	);
}
