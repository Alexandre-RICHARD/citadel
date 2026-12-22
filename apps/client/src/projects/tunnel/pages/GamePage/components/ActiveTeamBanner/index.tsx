import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import styles from "./activeTeamBanner.module.scss";

type Props = {
	name: string;
	color: TunnelColorEnum;
	turnNumber: number;
	successCount: number;
};

// Le bandeau pleine largeur de l'équipe qui joue, à sa couleur : le présentateur sait toujours à qui il parle
export function ActiveTeamBanner({
	name,
	color,
	turnNumber,
	successCount,
}: Props) {
	const { hue, content } = useTunnelColor(color);
	return (
		<div
			className={styles.banner}
			style={{ background: hue, color: content }}
		>
			<span className={styles.name}>{name}</span>
			<span className={styles.meta}>
				Tour {turnNumber}
				{successCount > 0 &&
					` · ${successCount} bonne${successCount > 1 ? "s" : ""} réponse${successCount > 1 ? "s" : ""} ce tour`}
			</span>
		</div>
	);
}
