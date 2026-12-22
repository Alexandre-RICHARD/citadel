import { Info, X } from "lucide-react";
import { useState } from "react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { computeGameInfo } from "../../../../helper/game/computeGameInfo";
import { formatDuration } from "../../../../helper/timer/formatDuration";
import { useNow } from "../../../../hooks/useNow";
import styles from "./infoPanel.module.scss";

type Props = { game: HostGameFm };

// La durée de la partie se lit à la minute près
const REFRESH_MS = 30_000;

function seenKey(gameId: number): string {
	return `tunnel-cheat-seen-${gameId}`;
}

function readSeenCount(gameId: number): number {
	try {
		return Number(localStorage.getItem(seenKey(gameId)) ?? "0");
	} catch {
		return 0;
	}
}

/**
 * Le panneau « i » du présentateur : où en est la partie, qui mène, combien d'écrans regardent. Le bouton rougit à
 * chaque nouvelle tentative de triche, puis redevient normal une fois le panneau ouvert
 */
export function InfoPanel({ game }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const [seenCount, setSeenCount] = useState(() => readSeenCount(game.id));
	const now = useNow(REFRESH_MS, Number.POSITIVE_INFINITY);
	const info = computeGameInfo(game.themes, game.teams);
	const hasNewAttempts = game.cheatAttemptCount > seenCount;

	function open() {
		setIsOpen(true);
		setSeenCount(game.cheatAttemptCount);
		try {
			localStorage.setItem(seenKey(game.id), String(game.cheatAttemptCount));
		} catch {
			// Sans stockage, le rouge revient au prochain chargement : sans gravité
		}
	}

	const rows: [string, string][] = [
		["Tour", String(game.play?.turnNumber ?? "—")],
		["Questions restantes", String(info.remainingQuestions)],
		["Thèmes terminés", String(info.completedThemes)],
		["Thèmes pas commencés", String(info.untouchedThemes)],
		[
			"Durée",
			game.startedAtMs === null ? "—" : formatDuration(now - game.startedAtMs),
		],
		["En tête", info.leaderNames.join(", ") || "—"],
		["Écrans connectés", String(game.viewerCount)],
		["Tentatives de triche", String(game.cheatAttemptCount)],
	];

	return (
		<div className={styles.wrapper}>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.toggle}`}
				data-alert={hasNewAttempts || undefined}
				aria-expanded={isOpen}
				aria-label={
					hasNewAttempts
						? "Informations : nouvelle tentative de triche"
						: "Informations sur la partie"
				}
				onClick={() => (isOpen ? setIsOpen(false) : open())}
			>
				{isOpen ? (
					<X
						size={20}
						aria-hidden
					/>
				) : (
					<Info
						size={20}
						aria-hidden
					/>
				)}
			</button>
			{isOpen && (
				<dl className={styles.panel}>
					{rows.map(([label, value]) => (
						<div
							key={label}
							className={styles.row}
						>
							<dt>{label}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
			)}
		</div>
	);
}
