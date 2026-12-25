import { clamp } from "@citadel/common/src/universal/number/clamp";
import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";
import type { CSSProperties } from "react";

import type { Camera } from "../../helper/exploration/camera.type";
import { getDistance } from "../../helper/exploration/getDistance";
import { getDistanceOpacity } from "../../helper/exploration/getDistanceOpacity";
import { locateInView } from "../../helper/exploration/locateInView";
import type { Marker } from "../../helper/exploration/marker.type";
import { spreadMarkers } from "../../helper/exploration/spreadMarkers";
import type { Collectible } from "../../type/collectible.type";
import type { Pose } from "../../type/pose.type";
import { CollectibleButton } from "./CollectibleButton";
import styles from "./exploration.module.scss";
import { getMarkerSize } from "./getMarkerSize";
import { Ground } from "./Ground";
import { useElementSize } from "./useElementSize";
import { useSmoothedPose } from "./useSmoothedPose";

const COMPASS_HEIGHT = 48;
const COMPASS_LABELS = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
const COMPASS_SECTOR = 360 / COMPASS_LABELS.length;

type Props = {
	playerPose: Pose;
	refreshDelay: number;
	collectibles: Collectible[];
	onIgnore: (collectible: Collectible) => void;
};

function getMarkerStyle(
	{ centerX, top }: Marker,
	iconSize: number,
	distance: number,
	zIndex: number,
): CSSProperties {
	return {
		"transform": `translate(-50%, 0) translate(${centerX}px, ${top}px)`,
		zIndex,
		"--icon-size": `${iconSize}px`,
		"--distance-opacity": getDistanceOpacity(distance),
	} as CSSProperties;
}

export function ExplorationView({
	playerPose,
	refreshDelay,
	collectibles,
	onIgnore,
}: Props) {
	const pose = useSmoothedPose(playerPose, refreshDelay);
	const { ref, size } = useElementSize();
	const camera: Camera = { pose, ...size };
	const distances = collectibles.map(({ location }) =>
		getDistance(pose.location, location),
	);
	const sortedDistances = distances.toSorted((first, second) => first - second);

	const locatedCollectibles = collectibles
		.map((collectible, index) => {
			const distance = distances[index] ?? 0;
			const viewLocation = locateInView(collectible.location, camera);
			const { iconSize, width, height } = getMarkerSize(
				collectible,
				distance,
				viewLocation.isInView,
			);
			return {
				collectible,
				distance,
				// Le plus proche passe devant
				zIndex: collectibles.length - sortedDistances.indexOf(distance),
				viewLocation,
				iconSize,
				marker: {
					id: collectible.id,
					// Étiquette comprise, il reste entier dans la vue, sous la boussole
					centerX: clamp(
						viewLocation.point.x,
						width / 2,
						size.width - width / 2,
					),
					top: clamp(
						viewLocation.point.y - iconSize / 2,
						COMPASS_HEIGHT,
						size.height - height,
					),
					width,
					height,
				},
			};
		})
		// Ceux de la vue gardent leur vraie place, ceux du bord s'écartent
		.toSorted(
			(first, second) =>
				Number(second.viewLocation.isInView) -
				Number(first.viewLocation.isInView),
		);
	const markers = spreadMarkers(
		locatedCollectibles.map(({ marker }) => marker),
		COMPASS_HEIGHT,
	);

	return (
		<div
			ref={ref}
			className={styles.scene}
		>
			{size.width > 0 ? (
				<>
					<Ground
						camera={camera}
						collectibles={collectibles}
					/>
					<div
						className={styles.crosshair}
						aria-hidden
					/>
					<p className={styles.compass}>
						{
							COMPASS_LABELS[
								Math.round(pose.heading / COMPASS_SECTOR) %
									COMPASS_LABELS.length
							]
						}{" "}
						{roundNumber(pose.heading, 0) % 360}°
					</p>
					{locatedCollectibles.map(
						(
							{ collectible, distance, zIndex, viewLocation, iconSize, marker },
							index,
						) => (
							<CollectibleButton
								key={collectible.id}
								collectible={collectible}
								distance={distance}
								height={collectible.location.z - pose.location.z}
								viewLocation={viewLocation}
								onIgnore={onIgnore}
								style={getMarkerStyle(
									markers[index] ?? marker,
									iconSize,
									distance,
									zIndex,
								)}
							/>
						),
					)}
				</>
			) : null}
		</div>
	);
}
