import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { Suspense } from "react";
import { Navigate, useParams } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { usePublicGame } from "../../api/play/usePublicGame";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { useWakeLock } from "../../hooks/useWakeLock";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { PlayerScreen } from "./components/PlayerScreen";
import styles from "./playerPage.module.scss";

type Props = { code: string };

function PlayerZone({ code }: Props) {
	const game = usePublicGame(code);
	return <PlayerScreen game={game} />;
}

// L'écran joueurs d'une partie, ouvert avec son code, sans compte. Après un rechargement, il revient à la même scène
export function PlayerPage() {
	const code = useParams().code?.toUpperCase() ?? "";
	useWakeLock();
	if (code === "")
		return (
			<Navigate
				to={TunnelPathEnum.PLAY}
				replace
			/>
		);

	return (
		<QueryErrorBoundary
			actionLabel="ouvrir cette partie"
			errorReasons={tunnelErrorReasons}
		>
			<Suspense
				fallback={
					<div className={styles.loading}>
						<Skeleton label="Connexion à la partie…">
							<div className={styles.placeholder} />
						</Skeleton>
					</div>
				}
			>
				<PlayerZone code={code} />
			</Suspense>
		</QueryErrorBoundary>
	);
}
