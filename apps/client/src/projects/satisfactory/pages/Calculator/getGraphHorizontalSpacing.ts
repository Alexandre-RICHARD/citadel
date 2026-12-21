import { getTextSize } from "@citadel/common/src/browser/dom/getTextSize";
import type { Edge, Node } from "vis-network/standalone";

// Les polices de getDiagramOptions, dans la police par défaut de vis-network
const FONT_FAMILY = "arial";
const NODE_TITLE_FONT_SIZE = 24;
const NODE_FONT_SIZE = 16;
const EDGE_FONT_SIZE = 20;
// Les marges des boîtes, et un peu d'air autour des étiquettes des flèches
const GAP = 64;

function getWidestLine(lines: number[]): number {
	return Math.max(0, ...lines);
}

function getNodeWidth({ label = "" }: Node): number {
	const [title = "", ...details] = label.replace(/<\/?b>/g, "").split("\n");
	return getWidestLine([
		getTextSize(title, NODE_TITLE_FONT_SIZE, FONT_FAMILY, "bold"),
		...details.map((line) => getTextSize(line, NODE_FONT_SIZE, FONT_FAMILY)),
	]);
}

function getEdgeLabelWidth({ label = "" }: Edge): number {
	return getWidestLine(
		label
			.split("\n")
			.map((line) => getTextSize(line, EDGE_FONT_SIZE, FONT_FAMILY, "bold")),
	);
}

// L'écart entre deux niveaux du graphe couché : la boîte la plus large, plus l'étiquette de flèche la plus large, pour
// que rien ne se chevauche
export function getGraphHorizontalSpacing(
	nodes: Node[],
	edges: Edge[],
): number {
	return (
		getWidestLine(nodes.map(getNodeWidth)) +
		getWidestLine(edges.map(getEdgeLabelWidth)) +
		GAP
	);
}
