import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum";

import styles from "./verdictAnnouncement.module.scss";

const WORDS: Record<VerdictEnum, string> = {
	[VerdictEnum.CORRECT]: "Juste !",
	[VerdictEnum.BONUS]: "Bonus !",
	[VerdictEnum.WRONG]: "Faux !",
};

type Props = {
	verdict: VerdictEnum;
	// Les points gagnés ; absent pour une erreur
	points?: number;
};

/**
 * Le verdict en plein écran, comme un coup de tampon, avant la scène qui le détaille. Il s'efface de lui-même après deux
 * secondes et demie ; la scène dit la même chose aux lecteurs d'écran
 */
export function VerdictAnnouncement({ verdict, points }: Props) {
	return (
		<div
			className={styles.overlay}
			data-verdict={verdict}
			data-announcement
			aria-hidden
		>
			<span className={styles.rays} />
			<span className={styles.wave} />
			<div className={styles.stamp}>
				<span className={styles.word}>{WORDS[verdict]}</span>
				{points !== undefined && (
					<span className={styles.points}>+{points}</span>
				)}
			</div>
		</div>
	);
}
