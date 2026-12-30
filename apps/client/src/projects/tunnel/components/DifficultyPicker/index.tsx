import { pluralize } from "@citadel/common/src/universal/string/pluralize";
import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules";
import { useId } from "react";

import { difficulties } from "../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import { DifficultyArches } from "../DifficultyArches";
import styles from "./difficultyPicker.module.scss";

type Props = {
	label: string;
	value: DifficultyEnum;
	onChange: (difficulty: DifficultyEnum) => void;
};

// Les quatre niveaux, avec leurs arches et leurs points
export function DifficultyPicker({ label, value, onChange }: Props) {
	const name = useId();
	return (
		<fieldset className={styles.difficultyPicker}>
			<legend className={styles.legend}>{label}</legend>
			<div className={styles.options}>
				{difficulties.map((difficulty) => (
					<label
						key={difficulty}
						className={styles.option}
						data-selected={difficulty === value || undefined}
					>
						<input
							type="radio"
							name={name}
							className={styles.radio}
							checked={difficulty === value}
							onChange={() => onChange(difficulty)}
						/>
						<DifficultyArches
							difficulty={difficulty}
							size={2.8}
						/>
						<span className={styles.name}>{difficultyLabels[difficulty]}</span>
						<span className={styles.points}>
							{pluralize(difficultyRules[difficulty].points, "point")}
						</span>
					</label>
				))}
			</div>
		</fieldset>
	);
}
