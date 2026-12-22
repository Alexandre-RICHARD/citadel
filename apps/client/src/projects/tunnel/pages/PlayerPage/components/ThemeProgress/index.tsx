import styles from "./themeProgress.module.scss";

type Props = {
	validatedPoints: number;
	pot: number;
	remainingPoints: number;
	// La couleur de la part validée : l'équipe active, ou le turquoise par défaut
	hue?: string;
};

// La barre façon jeu télé d'un thème : points validés, en suspens (cagnotte) et restants
export function ThemeProgress({
	validatedPoints,
	pot,
	remainingPoints,
	hue,
}: Props) {
	const total = validatedPoints + pot + remainingPoints;
	if (total === 0) return null;
	return (
		<div
			className={styles.bar}
			role="img"
			aria-label={`${validatedPoints} points validés, ${pot} en suspens, ${remainingPoints} restants`}
		>
			<span
				className={styles.validated}
				style={{ flexGrow: validatedPoints, background: hue }}
			/>
			<span
				className={styles.pot}
				style={{ flexGrow: pot }}
			/>
			<span
				className={styles.remaining}
				style={{ flexGrow: remainingPoints }}
			/>
		</div>
	);
}
