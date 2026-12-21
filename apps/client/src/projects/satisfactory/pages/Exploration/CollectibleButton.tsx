import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";
import type { CSSProperties } from "react";

import type { ViewLocation } from "../../helper/exploration/viewLocation.type";
import type { Collectible } from "../../type/collectible.type";
import styles from "./exploration.module.scss";
import { getCollectibleIcon } from "./getCollectibleIcon";

// En dessous, la différence de hauteur ne change rien au trajet
const NOTABLE_HEIGHT = 5;
const HALF_VIEW_ANGLE = 45;

type Props = {
	collectible: Collectible;
	distance: number;
	// Hauteur par rapport au joueur, en mètres
	height: number;
	viewLocation: ViewLocation;
	style: CSSProperties;
	onIgnore: (collectible: Collectible) => void;
};

export function CollectibleButton({
	collectible,
	distance,
	height,
	viewLocation: { isInView, turn },
	style,
	onIgnore,
}: Props) {
	const { name, amount, detail, category } = collectible;
	const title = amount > 1 ? `${name} × ${amount}` : name;
	// Déjà en face, mais trop haut ou trop bas : se tourner n'y changerait rien
	const isAboveOrBelow = !isInView && Math.abs(turn) < HALF_VIEW_ANGLE;
	const heightLabel = `${height > 0 ? "▲" : "▼"} ${roundNumber(Math.abs(height), 0)}`;
	const roundedDistance = `${roundNumber(distance, 0)} m`;

	return (
		<button
			type="button"
			className={styles.collectible}
			data-in-view={isInView}
			data-category={category}
			style={style}
			title={`Ignorer « ${title} »`}
			aria-label={`Ignorer « ${title} », à ${roundedDistance}`}
			onClick={() => {
				onIgnore(collectible);
			}}
		>
			<img
				className={styles.icon}
				src={getCollectibleIcon(collectible)}
				alt=""
				draggable={false}
			/>
			<span className={styles.details}>
				<span className={styles.measures}>
					<strong>{roundedDistance}</strong>
					{isInView && Math.abs(height) >= NOTABLE_HEIGHT ? (
						<span>{heightLabel}</span>
					) : null}
				</span>
				{isInView ? (
					<>
						<span className={styles.name}>{title}</span>
						{detail ? <span className={styles.detail}>{detail}</span> : null}
					</>
				) : (
					<span className={styles.turn}>
						{isAboveOrBelow
							? heightLabel
							: `${turn < 0 ? "↰" : "↱"} ${roundNumber(Math.abs(turn), 0)}°`}
					</span>
				)}
			</span>
		</button>
	);
}
