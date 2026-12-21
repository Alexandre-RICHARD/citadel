import { ITEM_NAMES } from "../../dictionaries/itemNames";
import { getItemsPerMinute } from "../../helper/calculator/getItemsPerMinute";
import type { ItemsInOut } from "../../type/itemsInOut.type";
import { getItemIcon } from "./getItemIcon";
import styles from "./recipeList.module.scss";

type Props = {
	resource: ItemsInOut;
	cycleDuration: number;
	isPerMinute: boolean;
};

export function ResourceBox({ resource, cycleDuration, isPerMinute }: Props) {
	const name = ITEM_NAMES[resource.item.name];
	const count = isPerMinute
		? getItemsPerMinute({
				cycleDuration,
				cycleItemCount: resource.quantityPerCycle,
			})
		: resource.quantityPerCycle;

	return (
		<li
			className={styles.resource}
			title={name}
		>
			<img
				className={styles.resourceIcon}
				src={getItemIcon(resource.item.name)}
				alt={name}
				loading="lazy"
			/>
			<span className={styles.resourceCount}>{count}</span>
		</li>
	);
}
