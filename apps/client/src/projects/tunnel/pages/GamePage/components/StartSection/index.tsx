import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { Play } from "lucide-react";
import { useState } from "react";

import { useStartGame } from "../../../../api/host/useStartGame";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import type { TeamPresentation } from "../../presentation/teamPresentation.type";
import { SetupSection } from "../SetupSection";
import { TeamPresentationControls } from "../TeamPresentationControls";
import styles from "./startSection.module.scss";

type Props = { game: HostGameFm; presentation: TeamPresentation };

// Ce qui manque encore avant de pouvoir lancer, dans l'ordre des étapes
function listMissingSteps(game: HostGameFm): string[] {
	return [
		...(game.drawnAt === null ? ["faire le tirage"] : []),
		...(game.teams.length < gameLimits.minTeams
			? [`créer au moins ${gameLimits.minTeams} équipes`]
			: []),
	];
}

export function StartSection({ game, presentation }: Props) {
	const start = useStartGame(game.id);
	const [isConfirming, setIsConfirming] = useState(false);
	const missing = listMissingSteps(game);

	return (
		<SetupSection
			step={6}
			title="Lancement"
			lead={
				missing.length === 0
					? "Tout est prêt. Une fois lancée, la partie ne se configure plus."
					: `Avant de lancer : ${missing.join(", ")}.`
			}
		>
			<div className={styles.actions}>
				<TeamPresentationControls
					teams={game.teams}
					presentation={presentation}
				/>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary} ${styles.start}`}
					disabled={missing.length > 0 || start.isPending}
					onClick={() => setIsConfirming(true)}
				>
					<Play
						size={20}
						aria-hidden
					/>
					Lancer la partie
				</button>
			</div>
			<ConfirmDialog
				open={isConfirming}
				title="Lancer la partie ?"
				description="Les options, les thèmes, le tirage et les équipes sont figés. La TV affiche le plateau."
				confirmLabel="Lancer"
				onConfirm={() => {
					setIsConfirming(false);
					start.mutate(undefined);
				}}
				onCancel={() => setIsConfirming(false)}
			/>
		</SetupSection>
	);
}
