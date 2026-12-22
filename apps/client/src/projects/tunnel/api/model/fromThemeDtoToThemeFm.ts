import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";

import { isTemporaryId } from "../../../../common/api/mutation/isTemporaryId";
import type { ThemeFm } from "./themeFm.type";

export function fromThemeDtoToThemeFm(theme: ThemeDto): ThemeFm {
	return {
		id: theme.id,
		name: theme.name,
		icon: theme.icon,
		color: theme.color,
		isPublic: theme.isPublic,
		questionCountByDifficulty: theme.questionCountByDifficulty,
		questionCount: theme.questionCountByDifficulty.reduce(
			(total, count) => total + count,
			0,
		),
		usedQuestionCount: theme.usedQuestionCount,
		isTemporary: isTemporaryId(theme.id),
	};
}
