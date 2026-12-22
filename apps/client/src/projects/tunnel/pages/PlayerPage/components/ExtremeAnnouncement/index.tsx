import { Arches } from "../../../../components/Arches";
import styles from "./extremeAnnouncement.module.scss";

/**
 * L'annonce d'une question extrême, avant de montrer le thème : l'écran vire au rouge, une bande traverse l'écran et
 * les quatre arches s'allument. Dans l'esprit d'une alerte de jeu vidéo, sans en reprendre les visuels. Elle s'efface
 * d'elle-même après trois secondes
 */
export function ExtremeAnnouncement() {
	return (
		<div
			className={styles.overlay}
			role="presentation"
		>
			<div className={styles.band}>
				<Arches
					lit={4}
					size={4}
					unit="em"
					color="#ffffff"
				/>
				<p className={styles.text}>Question extrême</p>
			</div>
		</div>
	);
}
