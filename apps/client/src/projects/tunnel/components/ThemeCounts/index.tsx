import { pluralize } from "@citadel/common/src/universal/string/pluralize";

import { difficulties } from "../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import { DifficultyArches } from "../DifficultyArches";
import styles from "./themeCounts.module.scss";

type Props = {
	// [faciles, intermédiaires, difficiles, extrêmes]
	countByDifficulty: readonly number[];
};

// Mes questions d'un thème, niveau par niveau : un tirage équilibré a besoin des quatre
export function ThemeCounts({ countByDifficulty }: Props) {
	return (
		<ul
			className={styles.themeCounts}
			aria-label="Questions par niveau"
		>
			{difficulties.map((difficulty) => {
				const count = countByDifficulty[difficulty - 1] ?? 0;
				return (
					<li
						key={difficulty}
						className={styles.count}
						data-empty={count === 0 || undefined}
						title={`${difficultyLabels[difficulty]} : ${pluralize(count, "question")}`}
					>
						<DifficultyArches
							difficulty={difficulty}
							size={2.2}
							label={difficultyLabels[difficulty]}
						/>
						<span className={styles.number}>{count}</span>
					</li>
				);
			})}
		</ul>
	);
}
