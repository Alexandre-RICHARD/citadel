import { buildGridPaths } from "../../helper/exploration/buildGridPaths";
import { buildRingPath } from "../../helper/exploration/buildRingPath";
import type { Camera } from "../../helper/exploration/camera.type";
import { projectSegment } from "../../helper/exploration/projectSegment";
import { toCameraPoint } from "../../helper/exploration/toCameraPoint";
import { toScreenPoint } from "../../helper/exploration/toScreenPoint";
import type { Collectible } from "../../type/collectible.type";
import styles from "./exploration.module.scss";

// Le plan passe sous les pieds du joueur : à hauteur de sol, il se réduirait à une ligne vu de face
const GROUND_DEPTH = 12;
const RING_RADIUSES = [50, 100, 250];
const FAR_AWAY = 10_000;
const LABEL_GAP = 6;
const CARDINAL_POINTS = [
	{ label: "N", x: 0, y: -1 },
	{ label: "E", x: 1, y: 0 },
	{ label: "S", x: 0, y: 1 },
	{ label: "O", x: -1, y: 0 },
];

type Props = {
	camera: Camera;
	collectibles: Collectible[];
};

export function Ground({ camera, collectibles }: Props) {
	const { location, heading } = camera.pose;
	const groundHeight = location.z - GROUND_DEPTH;
	const headingRadians = (heading * Math.PI) / 180;

	const stems = collectibles.flatMap(({ id, location: top }) => {
		const segment = projectSegment(top, { ...top, z: groundHeight }, camera);
		return segment ? [{ id, segment }] : [];
	});

	const ringLabels = RING_RADIUSES.map((radius) => ({
		text: `${radius} m`,
		point: {
			x: location.x + radius * Math.sin(headingRadians),
			y: location.y - radius * Math.cos(headingRadians),
			z: groundHeight,
		},
		className: styles.ringLabel,
	}));
	const cardinalLabels = CARDINAL_POINTS.map(({ label, x, y }) => ({
		text: label,
		point: {
			x: location.x + x * FAR_AWAY,
			y: location.y + y * FAR_AWAY,
			z: location.z,
		},
		className: styles.cardinal,
	}));

	return (
		<svg
			className={styles.ground}
			width={camera.width}
			height={camera.height}
			aria-hidden
		>
			{buildGridPaths(camera, groundHeight).map(({ d, opacity }) => (
				<path
					key={opacity}
					className={styles.grid}
					d={d}
					opacity={opacity}
				/>
			))}
			{RING_RADIUSES.map((radius) => (
				<path
					key={radius}
					className={styles.ring}
					d={buildRingPath(camera, groundHeight, radius)}
				/>
			))}
			{stems.map(({ id, segment: [top, bottom] }) => (
				<g
					key={id}
					className={styles.stem}
				>
					<line
						x1={top.x}
						y1={top.y}
						x2={bottom.x}
						y2={bottom.y}
					/>
					<circle
						cx={bottom.x}
						cy={bottom.y}
						r={3}
					/>
				</g>
			))}
			{[...ringLabels, ...cardinalLabels].map(({ text, point, className }) => {
				const cameraPoint = toCameraPoint(point, camera.pose);
				if (cameraPoint.depth <= 0) return null;
				const { x, y } = toScreenPoint(cameraPoint, camera);
				return (
					<text
						key={text}
						className={className}
						x={x}
						y={y - LABEL_GAP}
					>
						{text}
					</text>
				);
			})}
		</svg>
	);
}
