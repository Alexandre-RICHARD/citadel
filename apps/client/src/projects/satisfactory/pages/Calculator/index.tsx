import { useMemo, useState } from "react";

import type { SelectedFactoryLineData } from "../../type/selectedFactoryLineData.type";
import styles from "./calculator.module.scss";
import { getFactoryLine } from "./getFactoryLine";
import { GraphContainer } from "./GraphContainer";
import { RecipeSelector } from "./RecipeSelector";

export function Calculator() {
	const [selection, setSelection] = useState<SelectedFactoryLineData>({});

	const factoryLine = useMemo(() => getFactoryLine(selection), [selection]);

	return (
		<div className={styles.calculator}>
			<RecipeSelector
				selection={selection}
				onChange={setSelection}
			/>
			{factoryLine ? <GraphContainer factoryLine={factoryLine} /> : null}
		</div>
	);
}
