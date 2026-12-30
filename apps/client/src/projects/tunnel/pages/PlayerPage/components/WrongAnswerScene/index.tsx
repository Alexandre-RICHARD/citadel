import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";
import { X } from "lucide-react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import { VerdictAnnouncement } from "../VerdictAnnouncement";
import styles from "./wrongAnswerScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.WRONG_ANSWER> };

// Faux : la réponse reste cachée, et la cagnotte attend l'équipe qui réussira la question
export function WrongAnswerScene({ game, scene }: Props) {
	const team = game.teams.find(({ id }) => id === scene.teamId);
	const theme = game.themes.find(({ id }) => id === scene.themeId);
	if (team === undefined) return null;

	return (
		<>
			{/* Hors du bloc qui tremble : sa transformation le retiendrait au lieu de tout l'écran */}
			<VerdictAnnouncement verdict={VerdictEnum.WRONG} />
			<div
				className={styles.scene}
				data-shake
			>
				<TeamBanner
					name={team.name}
					color={team.color}
				/>
				<div className={styles.verdict}>
					<X
						className={styles.icon}
						strokeWidth={3}
						aria-hidden
					/>
					<span className={styles.word}>Faux</span>
				</div>
				{scene.pot > 0 && (
					<p className={styles.pot}>
						La cagnotte de {theme?.name ?? "ce thème"} reste en jeu :{" "}
						<strong>{scene.pot}</strong>
					</p>
				)}
			</div>
		</>
	);
}
