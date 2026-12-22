import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { useTunnelColor } from "../../hooks/useTunnelColor";
import styles from "./themeTile.module.scss";

type Props = {
	// L'emoji du thème, une donnée saisie : l'interface n'en écrit jamais elle-même
	icon: string;
	color: TunnelColorEnum;
	// Côté en rem
	size?: number;
};

// L'emoji d'un thème sur un carré de sa couleur
export function ThemeTile({ icon, color, size = 4.8 }: Props) {
	const { hue } = useTunnelColor(color);
	return (
		<span
			className={styles.themeTile}
			style={{
				background: hue,
				width: `${size}rem`,
				height: `${size}rem`,
				fontSize: `${size * 0.55}rem`,
			}}
			aria-hidden
		>
			{icon}
		</span>
	);
}
