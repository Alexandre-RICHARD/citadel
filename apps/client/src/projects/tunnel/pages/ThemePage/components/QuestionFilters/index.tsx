import { difficulties } from "../../../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import type { QuestionFilters as QuestionFiltersValue } from "../../../../helper/questionFilter/questionFilters.type";
import { QuestionUsageFilterEnum } from "../../../../helper/questionFilter/questionUsageFilter.enum";
import styles from "./questionFilters.module.scss";

const USAGE_LABELS: Record<QuestionUsageFilterEnum, string> = {
	[QuestionUsageFilterEnum.ALL]: "Toutes",
	[QuestionUsageFilterEnum.UNUSED]: "Pas encore utilisées",
	[QuestionUsageFilterEnum.USED]: "Déjà utilisées",
};

type Props = {
	value: QuestionFiltersValue;
	onChange: (filters: QuestionFiltersValue) => void;
};

type ChipProps = {
	label: string;
	isPressed: boolean;
	onClick: () => void;
};

function FilterChip({ label, isPressed, onClick }: ChipProps) {
	return (
		<button
			type="button"
			className={styles.chip}
			aria-pressed={isPressed}
			onClick={onClick}
		>
			{label}
		</button>
	);
}

// Filtrer par niveau et par statut
export function QuestionFilters({ value, onChange }: Props) {
	return (
		<div className={styles.questionFilters}>
			<div
				className={styles.group}
				role="group"
				aria-label="Filtrer par niveau"
			>
				<FilterChip
					label="Tous les niveaux"
					isPressed={value.difficulty === null}
					onClick={() => onChange({ ...value, difficulty: null })}
				/>
				{difficulties.map((difficulty) => (
					<FilterChip
						key={difficulty}
						label={difficultyLabels[difficulty]}
						isPressed={value.difficulty === difficulty}
						onClick={() => onChange({ ...value, difficulty })}
					/>
				))}
			</div>
			<div
				className={styles.group}
				role="group"
				aria-label="Filtrer par statut"
			>
				{Object.values(QuestionUsageFilterEnum).map((usage) => (
					<FilterChip
						key={usage}
						label={USAGE_LABELS[usage]}
						isPressed={value.usage === usage}
						onClick={() => onChange({ ...value, usage })}
					/>
				))}
			</div>
		</div>
	);
}
