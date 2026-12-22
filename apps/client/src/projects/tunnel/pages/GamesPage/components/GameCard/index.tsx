import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { Copy, FlaskConical, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useDeleteGame } from "../../../../api/game/useDeleteGame";
import { useDuplicateGame } from "../../../../api/game/useDuplicateGame";
import type { GameSummaryFm } from "../../../../api/model/gameSummaryFm.type";
import { RecapLinkActions } from "../../../../components/RecapLinkActions";
import globalStyles from "../../../../globalStyles.module.scss";
import { gameStatusLabels } from "../../../../helper/game/gameStatusLabels";
import { buildGamePath } from "../../../../routing/buildGamePath";
import styles from "./gameCard.module.scss";

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

type Props = { game: GameSummaryFm };

export function GameCard({ game }: Props) {
	const [isConfirming, setIsConfirming] = useState(false);
	const deleteGame = useDeleteGame(game.id);
	const navigate = useNavigate();
	const duplicateGame = useDuplicateGame(game.id, (copyId) => {
		void navigate(buildGamePath(copyId));
	});

	return (
		<li
			className={styles.card}
			data-temporary={game.isTemporary || undefined}
		>
			<Link
				to={buildGamePath(game.id)}
				className={styles.link}
			>
				<span className={styles.name}>{game.name}</span>
			</Link>
			<div className={styles.meta}>
				<span className={globalStyles.badge}>
					{gameStatusLabels[game.status]}
				</span>
				{game.isTest && (
					<span className={globalStyles.badge}>
						<FlaskConical
							size={14}
							aria-hidden
						/>
						Test
					</span>
				)}
				<span className={globalStyles.mono}>{game.code}</span>
			</div>
			<p className={styles.details}>
				{game.themeCount} thème{game.themeCount > 1 ? "s" : ""} ·{" "}
				{game.teamCount} équipe{game.teamCount > 1 ? "s" : ""} · créée le{" "}
				{DATE_FORMAT.format(game.createdAt)}
			</p>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.duplicate}`}
				onClick={() => duplicateGame.mutate()}
				disabled={game.isTemporary || duplicateGame.isPending}
				aria-label={`Dupliquer la partie ${game.name}`}
				title="Dupliquer : mêmes réglages, thèmes et équipes, sans tirage"
			>
				<Copy
					size={18}
					aria-hidden
				/>
			</button>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.delete}`}
				onClick={() => setIsConfirming(true)}
				aria-label={`Supprimer la partie ${game.name}`}
			>
				<Trash2
					size={18}
					aria-hidden
				/>
			</button>
			{game.recapToken !== null && <RecapLinkActions token={game.recapToken} />}
			<ConfirmDialog
				open={isConfirming}
				title={`Supprimer la partie ${game.name} ?`}
				description="Ses équipes, son tirage et son déroulé partent avec elle. Ses questions restent dans la banque, et redeviennent disponibles."
				confirmLabel="Supprimer"
				destructive
				onConfirm={() => {
					setIsConfirming(false);
					deleteGame.mutate(undefined);
				}}
				onCancel={() => setIsConfirming(false)}
			/>
		</li>
	);
}
