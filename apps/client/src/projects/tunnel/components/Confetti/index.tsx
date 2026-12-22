import type { CSSProperties } from "react";

import styles from "./confetti.module.scss";

type Props = {
	// Le nombre de confettis : l'effet grandit avec ce qui se fête
	count: number;
};

// Un hasard stable : la même pièce tombe toujours au même endroit, sans recalcul à chaque rendu
function seeded(index: number, salt: number): number {
	const value = Math.sin(index * 12.9898 + salt * 78.233) * 43_758.5453;
	return value - Math.floor(value);
}

// Les confettis prennent la couleur de l'équipe active, de l'or et du blanc
const HUES = ["var(--active-team)", "#f2ce3e", "#ffffff", "var(--active-team)"];

/**
 * Une pluie de confettis par-dessus la scène, en CSS seul. Rien ne s'affiche pour qui a demandé moins d'animations, ni
 * pendant le hors compétition (ambiance plus calme)
 */
export function Confetti({ count }: Props) {
	return (
		<div
			className={styles.layer}
			data-confetti
			aria-hidden
		>
			{Array.from({ length: count }, (_, index) => (
				<span
					key={index}
					className={styles.piece}
					style={
						{
							"--x": `${seeded(index, 1) * 100}%`,
							"--drift": `${(seeded(index, 2) - 0.5) * 30}vw`,
							"--delay": `${seeded(index, 3) * 0.9}s`,
							"--duration": `${2.2 + seeded(index, 4) * 1.8}s`,
							"--spin": `${360 + seeded(index, 5) * 720}deg`,
							"--size": `${0.35 + seeded(index, 6) * 0.45}em`,
							"background": HUES[index % HUES.length],
						} as CSSProperties
					}
				/>
			))}
		</div>
	);
}
