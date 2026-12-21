import { Icon } from "@citadel/design-system/src/atoms/Icon";
import { IconTokenEnum } from "@citadel/design-system/src/atoms/Icon/iconToken.enum";

import { GraphFactoryLineDirectionEnum as GraphDirection } from "../../enums/graphFactoryLineDirection.enum";
import { GraphFactoryLineSizeEnum as GraphSize } from "../../enums/graphFactoryLineSize.enum";
import styles from "./calculator.module.scss";

// Chaque clic fait tourner le sens du graphe d'un quart de tour
const NEXT_DIRECTION: Record<GraphDirection, GraphDirection> = {
	[GraphDirection.LEFT_TO_RIGHT]: GraphDirection.TOP_TO_BOTTOM,
	[GraphDirection.TOP_TO_BOTTOM]: GraphDirection.RIGHT_TO_LEFT,
	[GraphDirection.RIGHT_TO_LEFT]: GraphDirection.BOTTOM_TO_TOP,
	[GraphDirection.BOTTOM_TO_TOP]: GraphDirection.LEFT_TO_RIGHT,
};

const ICON_SIZE = 40;

type Props = {
	graphSize: GraphSize;
	setGraphSize: (newSize: GraphSize) => void;
	graphDirection: GraphDirection;
	setGraphDirection: (newDirection: GraphDirection) => void;
};

export function GraphHandlerButtons({
	graphSize,
	setGraphSize,
	graphDirection,
	setGraphDirection,
}: Props) {
	const isFullscreen = graphSize === GraphSize.FULLSCREEN;

	return (
		<div className={styles.graphButtons}>
			<button
				className={styles.graphButton}
				aria-label={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
				type="button"
				onClick={() => {
					setGraphSize(isFullscreen ? GraphSize.NORMAL : GraphSize.FULLSCREEN);
				}}
			>
				<Icon
					size={ICON_SIZE}
					iconToken={
						isFullscreen ? IconTokenEnum.Collapse : IconTokenEnum.Expand
					}
					color="#eeeeee"
				/>
			</button>
			<button
				className={styles.graphButton}
				aria-label="Tourner le graphe"
				type="button"
				onClick={() => {
					setGraphDirection(NEXT_DIRECTION[graphDirection]);
				}}
			>
				<span
					className={styles.directionArrow}
					data-direction={graphDirection}
				>
					<Icon
						size={ICON_SIZE}
						iconToken={IconTokenEnum.Arrow}
						color="#eeeeee"
					/>
				</span>
			</button>
		</div>
	);
}
