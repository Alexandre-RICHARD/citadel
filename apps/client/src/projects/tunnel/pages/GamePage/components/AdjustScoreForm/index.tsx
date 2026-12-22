import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { useState } from "react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import styles from "./adjustScoreForm.module.scss";

type Props = { game: HostGameFm };

type PendingAdjustment = {
	teamId: number;
	teamName: string;
	points: number;
	reason: string;
};

// Ajouter ou retirer des points à une équipe, avec un motif court (« jeu bonus », « fair-play »), après confirmation
export function AdjustScoreForm({ game }: Props) {
	const playAction = usePlayAction(game.id);
	const [teamId, setTeamId] = useState(game.teams[0]?.id ?? 0);
	const [points, setPoints] = useState("");
	const [reason, setReason] = useState("");
	const [pending, setPending] = useState<PendingAdjustment | null>(null);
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
				const team = game.teams.find(({ id }) => id === teamId);
				if (isValid && team !== undefined)
					setPending({
						teamId,
						teamName: team.name,
						points: value,
						reason: reason.trim(),
					});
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
				disabled={!isValid || playAction.isPending}
			>
				Ajuster
			</button>
			<ConfirmDialog
				open={pending !== null}
				title={
					pending === null
						? ""
						: `${pending.points > 0 ? "Ajouter" : "Retirer"} ${Math.abs(pending.points)} point${Math.abs(pending.points) > 1 ? "s" : ""} à ${pending.teamName} ?`
				}
				description={pending === null ? "" : `Motif : ${pending.reason}`}
				confirmLabel="Ajuster"
				onConfirm={() => {
					if (pending !== null)
						playAction.mutate({
							type: GameActionEnum.ADJUST_SCORE,
							teamId: pending.teamId,
							points: pending.points,
							reason: pending.reason,
						});
					setPending(null);
					setPoints("");
					setReason("");
				}}
				onCancel={() => setPending(null)}
			/>
		</form>
	);
}
