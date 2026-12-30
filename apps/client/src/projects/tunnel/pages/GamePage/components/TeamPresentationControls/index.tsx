import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { ChevronLeft, ChevronRight, Megaphone, X } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { TeamChip } from "../../../../components/TeamChip";
import globalStyles from "../../../../globalStyles.module.scss";
import type { TeamPresentation } from "../../presentation/teamPresentation.type";
import styles from "./teamPresentationControls.module.scss";

type Props = { teams: HostGameFm["teams"]; presentation: TeamPresentation };

// La présentation des équipes à la TV, facultative : le présentateur avance à son rythme
export function TeamPresentationControls({ teams, presentation }: Props) {
	const { step, previous, next, start, goTo, stop } = presentation;
	const button = `${globalStyles.button} ${globalStyles.buttonGhost}`;

	if (step === null)
		return (
			<button
				type="button"
				className={button}
				disabled={teams.length < gameLimits.minTeams}
				onClick={start}
			>
				<Megaphone
					size={18}
					aria-hidden
				/>
				Présenter les équipes
			</button>
		);

	const team = teams.find(({ id }) => id === step.teamId);
	return (
		<div
			className={styles.controls}
			role="group"
			aria-label="Présentation des équipes"
		>
			<p
				className={styles.current}
				role="status"
			>
				<span className={styles.label}>À la TV :</span>
				{team === undefined ? (
					"toutes les équipes"
				) : (
					<TeamChip
						name={team.name}
						color={team.color}
					/>
				)}
			</p>
			<button
				type="button"
				className={button}
				disabled={previous === null}
				onClick={() => previous !== null && goTo(previous)}
			>
				<ChevronLeft
					size={18}
					aria-hidden
				/>
				Précédente
			</button>
			<button
				type="button"
				className={button}
				disabled={next === null}
				onClick={() => next !== null && goTo(next)}
			>
				Suivante
				<ChevronRight
					size={18}
					aria-hidden
				/>
			</button>
			<button
				type="button"
				className={button}
				onClick={stop}
			>
				<X
					size={18}
					aria-hidden
				/>
				Terminer la présentation
			</button>
		</div>
	);
}
