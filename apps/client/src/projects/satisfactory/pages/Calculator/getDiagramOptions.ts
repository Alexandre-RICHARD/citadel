import type { Options } from "vis-network/standalone";

import { GraphFactoryLineDirectionEnum as GraphDirection } from "../../enums/graphFactoryLineDirection.enum";

type Args = {
	graphDirection: GraphDirection;
	// L'écart entre deux niveaux quand le graphe est couché, en pixels
	graphHorizontalSpacing: number;
};

export function getDiagramOptions({
	graphDirection,
	graphHorizontalSpacing,
}: Args): Options {
	const isGraphVertical = [
		GraphDirection.BOTTOM_TO_TOP,
		GraphDirection.TOP_TO_BOTTOM,
	].includes(graphDirection);

	return {
		autoResize: true,
		width: "100%",
		height: "100%",
		layout: {
			hierarchical: {
				direction: graphDirection,
				sortMethod: "directed",
				levelSeparation: isGraphVertical ? 180 : graphHorizontalSpacing,
				nodeSpacing: isGraphVertical ? 400 : 120,
			},
		},
		nodes: {
			color: "#fa9549",
			shape: "box",
			borderWidth: 0,
			chosen: false,
			font: {
				color: "#222222",
				size: 16,
				multi: true,
				bold: { size: 24 },
			},
			margin: { top: 12, right: 12, bottom: 12, left: 12 },
			physics: false,
		},
		edges: {
			arrows: { to: { enabled: true } },
			chosen: false,
			color: "#dadad7",
			font: {
				align: "horizontal",
				strokeWidth: 0,
				color: "#eeeeee",
				size: 20,
			},
			shadow: false,
			smooth: false,
			labelHighlightBold: false,
		},
		interaction: { tooltipDelay: 0 },
		physics: false,
	};
}
