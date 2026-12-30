import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";

import { useSetTeamOrder } from "../../../../api/host/useSetTeamOrder";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { moveItem } from "../../../../helper/game/moveItem";
import { sortByPlayOrder } from "../../../../helper/game/sortByPlayOrder";
import { NewTeamForm } from "../NewTeamForm";
import { RandomTeamsForm } from "../RandomTeamsForm";
import { SetupSection } from "../SetupSection";
import { TeamEditor } from "../TeamEditor";
import styles from "./teamsSection.module.scss";

type Props = { game: HostGameFm };

// Les équipes, dans leur ordre de passage (décidé par le mini-jeu de la vraie vie)
export function TeamsSection({ game }: Props) {
	const setTeamOrder = useSetTeamOrder(game.id);
	const teams = sortByPlayOrder(game.teams);
	const colors = teams.map(({ color }) => color);

	return (
		<SetupSection
			step={5}
			title="Équipes et ordre de passage"
			lead={`De ${gameLimits.minTeams} à ${gameLimits.maxTeams} équipes, chacune avec sa couleur. L’ordre ici est l’ordre de passage.`}
		>
			{teams.length === 0 ? (
				<p className={globalStyles.emptyState}>Aucune équipe pour l’instant.</p>
			) : (
				<ol className={styles.list}>
					{teams.map((team, index) => (
						<TeamEditor
							key={team.id}
							gameId={game.id}
							team={team}
							takenColors={colors.filter((color) => color !== team.color)}
							isFirst={index === 0}
							isLast={index === teams.length - 1}
							isMoving={setTeamOrder.isPending}
							onMove={(offset) =>
								setTeamOrder.mutate(
									moveItem(
										teams.map(({ id }) => id),
										index,
										index + offset,
									),
								)
							}
						/>
					))}
				</ol>
			)}
			<NewTeamForm
				gameId={game.id}
				teamCount={teams.length}
				takenColors={colors}
			/>
			<RandomTeamsForm
				gameId={game.id}
				teamCount={teams.length}
			/>
		</SetupSection>
	);
}
