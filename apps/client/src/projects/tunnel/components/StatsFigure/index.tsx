import type { StatsFigure as Figure } from "../../helper/stats/statsFigure.type";
import styles from "./statsFigure.module.scss";

type Props = { figure: Figure };

// Un seul chiffre, en très grand
export function StatsFigure({ figure }: Props) {
	return (
		<p className={styles.figure}>
			<span className={styles.value}>{figure.value}</span>
			<span className={styles.detail}>{figure.detail}</span>
		</p>
	);
}
