import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { Pause, Play } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { TeamChip } from "../../../../components/TeamChip";
import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./teamPauseList.module.scss";

type Props = { game: HostGameFm };

/**
 * Mettre une équipe en pause (partie fumer, enfants à coucher…) ou la réactiver. L'équipe en plein tour le finit
 * d'abord, et il reste toujours au moins une équipe qui joue
 */
export function TeamPauseList({ game }: Props) {
	const { busy, confirm } = useHostIntent();
	const playingCount = game.teams.filter(({ isPaused }) => !isPaused).length;

	return (
		<ul className={styles.list}>
			{game.teams.map((team) => {
				const isInTurn =
					team.id === game.play?.activeTeamId &&
					game.play.phase !== TurnPhaseEnum.CHOOSING_THEME;
				const canPause = !team.isPaused && !isInTurn && playingCount > 1;
				return (
					<li
						key={team.id}
						className={styles.item}
						data-paused={team.isPaused || undefined}
					>
						<TeamChip
							name={team.name}
							color={team.color}
						/>
						{team.isPaused && <span className={styles.state}>en pause</span>}
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							disabled={busy || (!team.isPaused && !canPause)}
							aria-label={
								team.isPaused
									? `Réactiver ${team.name}`
									: `Mettre ${team.name} en pause`
							}
							onClick={() =>
								confirm(
									team.isPaused
										? {
												dialog: HostDialogEnum.RESUME_TEAM,
												action: {
													type: GameActionEnum.RESUME_TEAM,
													teamId: team.id,
												},
												teamId: team.id,
											}
										: {
												dialog: HostDialogEnum.PAUSE_TEAM,
												action: {
													type: GameActionEnum.PAUSE_TEAM,
													teamId: team.id,
												},
												teamId: team.id,
											},
								)
							}
						>
							{team.isPaused ? (
								<Play
									size={16}
									aria-hidden
								/>
							) : (
								<Pause
									size={16}
									aria-hidden
								/>
							)}
						</button>
					</li>
				);
			})}
		</ul>
	);
}
