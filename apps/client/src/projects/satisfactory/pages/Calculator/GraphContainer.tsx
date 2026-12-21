import { useEffect, useMemo, useRef, useState } from "react";
import { Network } from "vis-network/standalone";

import { GraphFactoryLineDirectionEnum as GraphDirection } from "../../enums/graphFactoryLineDirection.enum";
import { GraphFactoryLineSizeEnum as GraphSize } from "../../enums/graphFactoryLineSize.enum";
import { summariseFactoryLine } from "../../helper/calculator/summariseFactoryLine";
import type { FactoryLine } from "../../type/factoryLine.type";
import { buildFactoryLineDiagram } from "./buildFactoryLineDiagram";
import styles from "./calculator.module.scss";
import { getDiagramOptions } from "./getDiagramOptions";
import { getGraphHorizontalSpacing } from "./getGraphHorizontalSpacing";
import { GraphHandlerButtons } from "./GraphHandlerButtons";
import { GraphSummary } from "./GraphSummary";

type Props = {
	factoryLine: FactoryLine;
};

export function GraphContainer({ factoryLine }: Props) {
	const [graphSize, setGraphSize] = useState(GraphSize.NORMAL);
	const [graphDirection, setGraphDirection] = useState(
		GraphDirection.RIGHT_TO_LEFT,
	);
	const visJsRef = useRef<HTMLDivElement>(null);

	const data = useMemo(
		() => buildFactoryLineDiagram(factoryLine),
		[factoryLine],
	);
	const factoryLineData = useMemo(
		() => summariseFactoryLine(factoryLine),
		[factoryLine],
	);
	const options = useMemo(
		() =>
			getDiagramOptions({
				graphDirection,
				graphHorizontalSpacing: getGraphHorizontalSpacing(
					data.nodes,
					data.edges,
				),
			}),
		[graphDirection, data],
	);

	useEffect(() => {
		if (!visJsRef.current) return undefined;
		const network = new Network(visJsRef.current, data, options);
		return () => {
			network.destroy();
		};
	}, [data, options]);

	return (
		<div
			className={styles.graph}
			data-size={graphSize}
		>
			<div
				className={styles.graphCanvas}
				ref={visJsRef}
			/>
			<GraphHandlerButtons
				graphSize={graphSize}
				setGraphSize={setGraphSize}
				graphDirection={graphDirection}
				setGraphDirection={setGraphDirection}
			/>
			<GraphSummary factoryLineData={factoryLineData} />
		</div>
	);
}
