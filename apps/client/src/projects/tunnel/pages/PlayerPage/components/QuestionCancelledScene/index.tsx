import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { Ban } from "lucide-react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import styles from "./questionCancelledScene.module.scss";

type Props = {
	game: PublicGameFm;
	scene: SceneOf<SceneEnum.QUESTION_CANCELLED>;
};

/**
 * Une question vient d'être annulée, sans pénalité. L'équipe joue la suivante ou se retire ; sans bonne réponse pendant
 * ce tour, se retirer ne rapporte rien. Rien de la question annulée ne s'affiche
 */
export function QuestionCancelledScene({ game, scene }: Props) {
	const team = game.teams.find(({ id }) => id === scene.teamId);
	const theme = game.themes.find(({ id }) => id === scene.themeId);
	if (team === undefined) return null;

	return (
		<div className={styles.scene}>
			<TeamBanner
				name={team.name}
				color={team.color}
			/>
			<div className={styles.verdict}>
				<Ban
					className={styles.icon}
					aria-hidden
				/>
				<span className={styles.word}>Question annulée</span>
			</div>
			<div className={styles.choice}>
				<p className={styles.option}>
					<DifficultyArches
						difficulty={scene.nextDifficulty}
						size={2.4}
						unit="em"
					/>
					Jouer la question suivante : {difficultyLabels[scene.nextDifficulty]}
				</p>
				<p className={styles.option}>
					{scene.canBank
						? `Ou se retirer et encaisser ${scene.pot} point${scene.pot > 1 ? "s" : ""} de ${theme?.name ?? "ce thème"}`
						: "Ou se retirer, sans rien encaisser : aucune bonne réponse pendant ce tour"}
				</p>
			</div>
		</div>
	);
}
