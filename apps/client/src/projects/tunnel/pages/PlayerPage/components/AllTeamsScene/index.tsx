import type { CSSProperties } from "react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { TeamChip } from "../../../../components/TeamChip";
import { sortByPlayOrder } from "../../../../helper/game/sortByPlayOrder";
import styles from "./allTeamsScene.module.scss";

type Props = { teams: PublicGameFm["teams"] };

// La fin de la présentation : toutes les équipes réunies, dans l'ordre de passage
export function AllTeamsScene({ teams }: Props) {
	return (
		<div className={styles.scene}>
			<h1 className={styles.title}>Que le meilleur gagne !</h1>
			<ul className={styles.teams}>
				{sortByPlayOrder(teams).map((team, index) => (
					<li
						key={team.id}
						className={styles.team}
						style={{ "--index": index } as CSSProperties}
					>
						<span className={styles.name}>
							<TeamChip
								name={team.name}
								color={team.color}
								solid
							/>
						</span>
						{team.members.length > 0 && (
							<span className={styles.members}>{team.members.join(", ")}</span>
						)}
					</li>
				))}
			</ul>
		</div>
	);
}
