import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";

import { ITEM_NAMES } from "../../dictionaries/itemNames";
import type { FactoryLineData } from "../../type/factoryLineData.type";
import styles from "./calculator.module.scss";

type Props = {
	factoryLineData: FactoryLineData;
};

export function GraphSummary({ factoryLineData }: Props) {
	return (
		<div className={styles.graphSummary}>
			<p>{roundNumber(factoryLineData.totalPowerRequired, 2)} MW</p>
			<p>{roundNumber(factoryLineData.totalEnergyRequired, 2)} MJ par objet</p>
			{factoryLineData.rawResources.map(({ item, quantityPerMinute }) => (
				<p key={item.name}>
					{ITEM_NAMES[item.name]} - {roundNumber(quantityPerMinute, 2)} / min
				</p>
			))}
		</div>
	);
}
