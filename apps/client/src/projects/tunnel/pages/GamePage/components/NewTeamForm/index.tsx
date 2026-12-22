import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { findFreeColor } from "@citadel/specs/src/projects/tunnel/helper/game/findFreeColor";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { Plus } from "lucide-react";
import { useState } from "react";

import { useCreateTeam } from "../../../../api/host/useCreateTeam";
import globalStyles from "../../../../globalStyles.module.scss";
import styles from "./newTeamForm.module.scss";

type Props = {
	gameId: number;
	teamCount: number;
	takenColors: readonly TunnelColorEnum[];
};

// Une nouvelle équipe prend la première couleur libre ; ses membres s'ajoutent ensuite
export function NewTeamForm({ gameId, teamCount, takenColors }: Props) {
	const createTeam = useCreateTeam(gameId);
	const [name, setName] = useState("");
	const color = findFreeColor(takenColors);
	const isFull = teamCount >= gameLimits.maxTeams || color === null;
	const trimmedName = name.trim();
	// Pendant l’envoi de l’équipe précédente, un second envoi serait ignoré : le nom tapé reste dans le champ
	const isSaving = createTeam.isPending;

	return (
		<form
			className={styles.form}
			onSubmit={(event) => {
				event.preventDefault();
				if (trimmedName === "" || color === null || isSaving) return;
				createTeam.mutate({ name: trimmedName, color, members: [] });
				setName("");
			}}
		>
			<label className={globalStyles.field}>
				Nom de la nouvelle équipe
				<input
					className={globalStyles.input}
					value={name}
					maxLength={50}
					placeholder={`Équipe ${teamCount + 1}`}
					disabled={isFull}
					onChange={(event) => setName(event.target.value)}
				/>
			</label>
			<button
				type="submit"
				className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
				disabled={isFull || trimmedName === "" || isSaving}
			>
				<Plus
					size={18}
					strokeWidth={2.6}
					aria-hidden
				/>
				Ajouter l’équipe
			</button>
		</form>
	);
}
