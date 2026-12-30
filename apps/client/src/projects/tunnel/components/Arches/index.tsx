import styles from "./arches.module.scss";

// Du plus petit au plus grand, dans une boîte de 64 × 58 : les arches du cahier des charges (§13)
const ARCH_PATHS = [
	"M26 56V34a6 6 0 0 1 12 0v22",
	"M19 56V34a13 13 0 0 1 26 0v22",
	"M12 56V34a20 20 0 0 1 40 0v22",
	"M5 56V34a27 27 0 0 1 54 0v22",
];

type Props = {
	// Nombre d'arches allumées, de l'intérieur vers l'extérieur : le niveau d'une question, de 1 (facile) à 4 (extrême)
	lit: number;
	// Largeur, en rem par défaut ; la hauteur suit. En em sur l'écran joueurs, calé sur la largeur de la TV
	size?: number | undefined;
	unit?: "rem" | "em" | undefined;
	// Couleur des arches allumées, par défaut le turquoise du thème
	color?: string;
	// Annoncé aux lecteurs d'écran ; sans libellé, le motif est décoratif
	label?: string | undefined;
};

// Le motif du Tunnel : des arches emboîtées, dont le nombre allumé dit le niveau
export function Arches({ lit, size = 3.2, unit = "rem", color, label }: Props) {
	return (
		<svg
			className={styles.arches}
			style={{ width: `${size}${unit}`, height: `${(size * 58) / 64}${unit}` }}
			viewBox="0 0 64 58"
			fill="none"
			strokeWidth={5}
			strokeLinecap="round"
			role={label === undefined ? undefined : "img"}
			aria-label={label}
			aria-hidden={label === undefined}
		>
			{ARCH_PATHS.map((path, index) => (
				<path
					key={path}
					d={path}
					className={index < lit ? styles.lit : styles.unlit}
					style={index < lit && color ? { stroke: color } : undefined}
				/>
			))}
		</svg>
	);
}
