import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { useTunnelColor } from "../../hooks/useTunnelColor";
import styles from "./teamChip.module.scss";

type Props = {
	name: string;
	color: TunnelColorEnum;
	// solid : un aplat à la couleur de l'équipe ; sinon une pastille devant le nom
	solid?: boolean;
	// La pastille après le nom, pour ne pas couper une phrase
	dotLast?: boolean;
};

// Une équipe : sa couleur accompagne toujours son nom (rouge et rose se ressemblent depuis un canapé)
export function TeamChip({
	name,
	color,
	solid = false,
	dotLast = false,
}: Props) {
	const { hue, content } = useTunnelColor(color);
	return solid ? (
		<span
			className={styles.solid}
			style={{ background: hue, color: content }}
		>
			{name}
		</span>
	) : (
		<span
			className={styles.chip}
			data-dot-last={dotLast || undefined}
		>
			<span
				className={styles.dot}
				style={{ background: hue }}
				aria-hidden
			/>
			{name}
		</span>
	);
}
