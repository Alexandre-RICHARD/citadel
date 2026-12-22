import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

import type { QuestionUsageFilterEnum } from "./questionUsageFilter.enum";

export type QuestionFilters = {
	// null : tous les niveaux
	difficulty: DifficultyEnum | null;
	usage: QuestionUsageFilterEnum;
};
