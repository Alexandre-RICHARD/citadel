import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import type { ReactNode } from "react";

import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import styles from "./teamBanner.module.scss";

type Props = {
	name: string;
	color: TunnelColorEnum;
	children?: ReactNode;
};

// Le bandeau pleine largeur de l'équipe qui joue, façon jeu télé
export function TeamBanner({ name, color, children }: Props) {
	const { hue, content } = useTunnelColor(color);
	return (
		<div
			className={styles.banner}
			style={{ background: hue, color: content }}
		>
			<span className={styles.name}>{name}</span>
			{children !== undefined && (
				<span className={styles.extra}>{children}</span>
			)}
		</div>
	);
}
