import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { Confetti } from "../../../../components/Confetti";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { Markdown } from "../../../../components/Markdown";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import type { SceneOf } from "../../sceneOf.type";
import { TeamBanner } from "../TeamBanner";
import { VerdictAnnouncement } from "../VerdictAnnouncement";
import styles from "./correctAnswerScene.module.scss";

type Props = { game: PublicGameFm; scene: SceneOf<SceneEnum.CORRECT_ANSWER> };

// La bonne réponse : la réponse et son explication, la nouvelle cagnotte, puis la suite (question suivante ou thème fini)
export function CorrectAnswerScene({ game, scene }: Props) {
	const team = game.teams.find(({ id }) => id === scene.teamId);
	if (team === undefined) return null;
	const isBonus = scene.verdict === VerdictEnum.BONUS;

	return (
		<div className={styles.scene}>
			<VerdictAnnouncement
				verdict={scene.verdict}
				points={scene.pointsAwarded}
			/>
			{scene.bank !== null && (
				<Confetti count={Math.min(30 + scene.bank.points * 10, 160)} />
			)}
			<TeamBanner
				name={team.name}
				color={team.color}
			>
				{isBonus ? "Bonus ! " : "Juste ! "}+{scene.pointsAwarded}
			</TeamBanner>
			<p className={styles.statement}>{scene.statement}</p>
			<p className={styles.answer}>{scene.answer}</p>
			{scene.explanation !== null && (
				<div className={styles.explanation}>
					<Markdown>{scene.explanation}</Markdown>
				</div>
			)}
			<div className={styles.footer}>
				{scene.bank === null ? (
					<>
						<span className={styles.pot}>
							Cagnotte <strong>{scene.pot}</strong>
						</span>
						{scene.nextDifficulty !== null && (
							<span className={styles.next}>
								Question suivante :
								<DifficultyArches
									difficulty={scene.nextDifficulty}
									size={1.4}
									unit="em"
								/>
								{difficultyLabels[scene.nextDifficulty]}
							</span>
						)}
					</>
				) : (
					<span className={styles.pot}>
						Thème terminé : <strong>{scene.bank.points}</strong> point
						{scene.bank.points > 1 ? "s" : ""} encaissé
						{scene.bank.points > 1 ? "s" : ""}, score {scene.bank.score}
					</span>
				)}
			</div>
		</div>
	);
}
