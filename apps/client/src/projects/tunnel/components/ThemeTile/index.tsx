import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { useTunnelColor } from "../../hooks/useTunnelColor";
import styles from "./themeTile.module.scss";

type Props = {
	// L'emoji du thème, une donnée saisie : l'interface n'en écrit jamais elle-même
	icon: string;
	color: TunnelColorEnum;
	// Côté, en rem par défaut ; en em sur l'écran joueurs, dont toutes les tailles suivent la largeur de la TV
	size?: number;
	unit?: "rem" | "em";
};

// L'emoji occupe un peu plus de la moitié du carré
const ICON_RATIO = 0.55;

// L'emoji d'un thème sur un carré de sa couleur
export function ThemeTile({ icon, color, size = 4.8, unit = "rem" }: Props) {
	const { hue } = useTunnelColor(color);
	return (
		<span
			className={styles.themeTile}
			// En em, la largeur se mesure sur la taille de l'emoji elle-même : d'où le rapport inverse
			style={{
				background: hue,
				fontSize: `${size * ICON_RATIO}${unit}`,
				width: `${1 / ICON_RATIO}em`,
				height: `${1 / ICON_RATIO}em`,
			}}
			aria-hidden
		>
			{icon}
		</span>
	);
}
