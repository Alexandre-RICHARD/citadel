import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { Shuffle } from "lucide-react";
import { useState } from "react";

import { useRandomizeTeams } from "../../../../api/host/useRandomizeTeams";
import globalStyles from "../../../../globalStyles.module.scss";
import { parsePlayerNames } from "../../../../helper/game/parsePlayerNames";
import styles from "./randomTeamsForm.module.scss";

type Props = { gameId: number; teamCount: number };

const MAX_PLAYERS = 200;

const TEAM_COUNTS = Array.from(
	{ length: gameLimits.maxTeams - gameLimits.minTeams + 1 },
	(_, index) => gameLimits.minTeams + index,
);

/**
 * Répartir des joueurs au hasard : la liste des présents, un par ligne, et le nombre d'équipes. Les équipes en place
 * sont remplacées, d'où la confirmation quand il y en a
 */
export function RandomTeamsForm({ gameId, teamCount }: Props) {
	const randomizeTeams = useRandomizeTeams(gameId);
	const [text, setText] = useState("");
	const [wantedTeams, setWantedTeams] = useState<number>(gameLimits.minTeams);
	const [isConfirming, setIsConfirming] = useState(false);
	const players = parsePlayerNames(text);
	const isValid =
		players.length >= wantedTeams && players.length <= MAX_PLAYERS;

	function randomize() {
		// La liste reste affichée : un nouveau tirage avec les mêmes joueurs est à un clic
		randomizeTeams.mutate({ players, teamCount: wantedTeams });
	}

	return (
		<details className={styles.details}>
			<summary className={styles.summary}>
				<Shuffle
					size={18}
					aria-hidden
				/>
				Répartir des joueurs au hasard
			</summary>
			<form
				className={styles.form}
				onSubmit={(event) => {
					event.preventDefault();
					if (!isValid) return;
					if (teamCount > 0) setIsConfirming(true);
					else randomize();
				}}
			>
				<label
					className={globalStyles.field}
					htmlFor="random-teams-players"
				>
					Joueurs, un par ligne
					<textarea
						id="random-teams-players"
						className={`${globalStyles.input} ${globalStyles.textarea}`}
						rows={6}
						value={text}
						onChange={(event) => setText(event.target.value)}
					/>
				</label>
				<p className={globalStyles.hint}>
					{players.length} joueur{players.length > 1 ? "s" : ""}
					{players.length > MAX_PLAYERS && ` : ${MAX_PLAYERS} au plus`}
				</p>
				<div className={styles.row}>
					<label
						className={globalStyles.field}
						htmlFor="random-teams-count"
					>
						Nombre d’équipes
						<select
							id="random-teams-count"
							className={globalStyles.input}
							value={wantedTeams}
							onChange={(event) => setWantedTeams(Number(event.target.value))}
						>
							{TEAM_COUNTS.map((count) => (
								<option
									key={count}
									value={count}
								>
									{count}
								</option>
							))}
						</select>
					</label>
					<button
						type="submit"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						disabled={!isValid || randomizeTeams.isPending}
					>
						<Shuffle
							size={18}
							aria-hidden
						/>
						Répartir
					</button>
				</div>
			</form>
			<ConfirmDialog
				open={isConfirming}
				title="Remplacer les équipes ?"
				description={`Les ${teamCount} équipes en place et leurs membres seront supprimés, puis remplacés par ${wantedTeams} équipes tirées au hasard.`}
				confirmLabel="Remplacer"
				destructive
				onConfirm={() => {
					setIsConfirming(false);
					randomize();
				}}
				onCancel={() => setIsConfirming(false)}
			/>
		</details>
	);
}
