import { ErrorState } from "@citadel/design-system/src/molecules/ErrorState";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum";
import { useEffect } from "react";
import { Link } from "react-router";

import { ApiError } from "../../../../../../common/api/error/ApiError";
import { buildFailureMessage } from "../../../../../../common/api/error/buildFailureMessage";
import { getErrorReason } from "../../../../../../common/api/error/getErrorReason";
import { isTransientApiError } from "../../../../../../common/api/error/isTransientApiError";
import { tunnelErrorReasons } from "../../../../api/tunnelErrorReasons";
import { TopBar } from "../../../../components/TopBar";
import globalStyles from "../../../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../../../routing/tunnelPath.enum";
import styles from "./playerErrorState.module.scss";

type Props = { error: unknown; retry: () => void };

// Une place se libère quand un écran se ferme : l'écran refusé réessaie seul, sans que personne ne touche à rien
const ROOM_FULL_RETRY_MS = 5000;

// Ici la partie n'est connue que par son code, peut-être mal tapé : rien ne dit qu'elle a existé
const playerErrorReasons = {
	...tunnelErrorReasons,
	[TunnelErrorCodeEnum.GAME_NOT_FOUND]: "aucune partie ne correspond à ce code",
};

function readCode(error: unknown): string | null {
	return error instanceof ApiError ? error.code : null;
}

function ErrorReason({ error, retry }: Props) {
	const code = readCode(error);
	const retryAfterMs =
		error instanceof ApiError && error.retryAfterSeconds !== null
			? error.retryAfterSeconds * 1000
			: ROOM_FULL_RETRY_MS;
	const retriesAlone =
		code === TunnelErrorCodeEnum.ROOM_FULL ||
		code === TunnelErrorCodeEnum.JOIN_BLOCKED;

	useEffect(() => {
		if (!retriesAlone) return undefined;
		const timer = window.setTimeout(retry, retryAfterMs);
		return () => window.clearTimeout(timer);
	}, [retriesAlone, retry, retryAfterMs]);

	if (code === TunnelErrorCodeEnum.ROOM_FULL)
		return (
			<>
				<h1 className={styles.title}>La salle est pleine</h1>
				<p className={styles.text}>
					Vingt écrans regardent déjà la partie. Nouvel essai automatique dans
					quelques secondes.
				</p>
			</>
		);

	if (code === TunnelErrorCodeEnum.JOIN_BLOCKED)
		return (
			<>
				<h1 className={styles.title}>Trop de codes erronés</h1>
				<p className={styles.text}>
					La saisie est bloquée sur cet appareil pendant{" "}
					{Math.ceil(retryAfterMs / 60_000)} minute
					{retryAfterMs > 60_000 ? "s" : ""}.
				</p>
			</>
		);

	return (
		<>
			<ErrorState
				message={buildFailureMessage(
					"ouvrir cette partie",
					getErrorReason(error, { projectReasons: playerErrorReasons }),
				)}
				onRetry={isTransientApiError(error) ? retry : undefined}
			/>
			<Link
				to={TunnelPathEnum.PLAY}
				className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
			>
				Essayer un autre code
			</Link>
		</>
	);
}

/**
 * L'écran joueurs qui ne peut pas (encore) afficher la partie. Salle pleine : il réessaie tout seul toutes les
 * 5 secondes. Trop de codes erronés : il dit combien de minutes attendre, puis réessaie
 */
export function PlayerErrorState({ error, retry }: Props) {
	return (
		<div className={globalStyles.screenWithBar}>
			<TopBar
				back={{ to: TunnelPathEnum.PLAY, label: "Saisir un autre code" }}
			/>
			<main className={styles.state}>
				<ErrorReason
					error={error}
					retry={retry}
				/>
			</main>
		</div>
	);
}
