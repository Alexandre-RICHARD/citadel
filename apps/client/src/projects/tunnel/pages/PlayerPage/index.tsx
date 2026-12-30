import { isGameCode } from "@citadel/specs/src/projects/tunnel/helper/gameCode/isGameCode.ts";
import { useEffect } from "react";
import { Navigate, useParams, useSearchParams } from "react-router";

import { usePublicGame } from "../../api/play/usePublicGame";
import { joinedCode } from "../../helper/device/joinedCode";
import { prefersHomeView } from "../../helper/device/prefersHomeView";
import { useWakeLock } from "../../hooks/useWakeLock";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { PlayerBoundary } from "./components/PlayerBoundary";
import { PlayerHome } from "./components/PlayerHome";
import { PlayerScreen } from "./components/PlayerScreen";
import { PlayerViewEnum } from "./playerView.enum";

type Props = { code: string };

function PlayerZone({ code }: Props) {
	const game = usePublicGame(code);
	const [searchParams, setSearchParams] = useSearchParams();
	const requested = searchParams.get("vue");
	const view =
		requested === PlayerViewEnum.HOME || requested === PlayerViewEnum.FOLLOW
			? requested
			: prefersHomeView()
				? PlayerViewEnum.HOME
				: PlayerViewEnum.FOLLOW;

	useEffect(() => {
		joinedCode.remember(code);
	}, [code]);

	if (view === PlayerViewEnum.HOME)
		return (
			<PlayerHome
				game={game}
				onFollow={() => setSearchParams({ vue: PlayerViewEnum.FOLLOW })}
			/>
		);
	return (
		<PlayerScreen
			game={game}
			onShowHome={() => setSearchParams({ vue: PlayerViewEnum.HOME })}
		/>
	);
}

/**
 * L'écran joueurs d'une partie, ouvert avec son code, sans compte. Une TV suit le présentateur ; un téléphone ouvre
 * l'accueil en navigation libre. Après un rechargement, l'écran revient à la même scène
 */
export function PlayerPage() {
	const code = useParams().code?.toUpperCase() ?? "";
	useWakeLock();
	if (!isGameCode(code))
		return (
			<Navigate
				to={TunnelPathEnum.PLAY}
				replace
			/>
		);

	return (
		<PlayerBoundary>
			<PlayerZone code={code} />
		</PlayerBoundary>
	);
}
