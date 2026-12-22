import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Suspense } from "react";

import { ErrorBoundary } from "../../../../../../react/ErrorBoundary";
import styles from "../../playerPage.module.scss";
import { PlayerErrorState } from "../PlayerErrorState";

type Props = { children: ReactNode };

/**
 * La lecture de la partie et ses erreurs propres : salle pleine ou appareil bloqué, l'écran réessaie de lui-même.
 * Partagé avec la page d'une question relue
 */
export function PlayerBoundary({ children }: Props) {
	const { reset } = useQueryErrorResetBoundary();
	return (
		<ErrorBoundary
			onReset={reset}
			renderFallback={(error, retry) => (
				<PlayerErrorState
					error={error}
					retry={retry}
				/>
			)}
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
				{children}
			</Suspense>
		</ErrorBoundary>
	);
}
