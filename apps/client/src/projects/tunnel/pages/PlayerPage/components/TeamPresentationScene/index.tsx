import type { CSSProperties } from "react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import styles from "./teamPresentationScene.module.scss";

type Props = { team: PublicGameFm["teams"][number] };

// Une équipe en plein écran, à sa couleur : son nom, puis ses membres un par un
export function TeamPresentationScene({ team }: Props) {
	const { hue, content } = useTunnelColor(team.color);

	return (
		<div
			className={styles.scene}
			style={{ "--team": hue, "--team-content": content } as CSSProperties}
		>
			<span
				className={styles.background}
				aria-hidden
			>
				<span className={styles.rays} />
			</span>
			<h1 className={styles.name}>{team.name}</h1>
			{team.members.length > 0 && (
				<ul className={styles.members}>
					{team.members.map((member, index) => (
						<li
							// Deux membres peuvent porter le même prénom : l'index les distingue
							// eslint-disable-next-line react/no-array-index-key
							key={`${member}-${index}`}
							className={styles.member}
							style={{ "--index": index } as CSSProperties}
						>
							{member}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
