import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { useState } from "react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./adjustScoreForm.module.scss";

type Props = { game: HostGameFm };

// « +3 points », « −1 point »
function formatPoints(points: number): string {
	const sign = points > 0 ? "+" : "−";
	const size = Math.abs(points);
	return `${sign}${size} point${size > 1 ? "s" : ""}`;
}

// Ajouter ou retirer des points à une équipe, avec un motif court (« jeu bonus », « fair-play »), après confirmation (reflétée à la TV)
export function AdjustScoreForm({ game }: Props) {
	const { busy, confirm } = useHostIntent();
	const [teamId, setTeamId] = useState(game.teams[0]?.id ?? 0);
	const [points, setPoints] = useState("");
	const [reason, setReason] = useState("");
	const value = Math.round(Number(points));
	const isValid =
		points.trim() !== "" &&
		!Number.isNaN(value) &&
		value !== 0 &&
		Math.abs(value) <= gameLimits.maxAdjustment &&
		reason.trim() !== "";

	return (
		<form
			className={styles.form}
			onSubmit={(event) => {
				event.preventDefault();
				if (!isValid) return;
				confirm({
					dialog: HostDialogEnum.ADJUST_SCORE,
					action: {
						type: GameActionEnum.ADJUST_SCORE,
						teamId,
						points: value,
						reason: reason.trim(),
					},
					teamId,
					description: `${formatPoints(value)} · motif : ${reason.trim()}`,
				});
				setPoints("");
				setReason("");
			}}
		>
			<h3 className={styles.title}>Ajuster des points</h3>
			<label className={globalStyles.field}>
				Équipe
				<select
					className={globalStyles.input}
					value={teamId}
					onChange={(event) => setTeamId(Number(event.target.value))}
				>
					{game.teams.map((team) => (
						<option
							key={team.id}
							value={team.id}
						>
							{team.name}
						</option>
					))}
				</select>
			</label>
			<label className={globalStyles.field}>
				Points (négatif pour retirer)
				<input
					className={globalStyles.input}
					type="number"
					inputMode="numeric"
					min={-gameLimits.maxAdjustment}
					max={gameLimits.maxAdjustment}
					value={points}
					onChange={(event) => setPoints(event.target.value)}
				/>
			</label>
			<label className={globalStyles.field}>
				Motif
				<input
					className={globalStyles.input}
					maxLength={100}
					placeholder="Jeu bonus"
					value={reason}
					onChange={(event) => setReason(event.target.value)}
				/>
			</label>
			<button
				type="submit"
				className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
				disabled={!isValid || busy}
			>
				Ajuster
			</button>
		</form>
	);
}
