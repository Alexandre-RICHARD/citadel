import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type.ts";

import type { ThemeBean } from "../../../bean/themeBean.type.ts";

export function fromThemeBeanToThemeDto(themeBean: ThemeBean): ThemeDto {
	return {
		id: themeBean.id,
		name: themeBean.name,
		icon: themeBean.icon,
		color: themeBean.color,
		isPublic: themeBean.isPublic,
		questionCountByDifficulty: themeBean.questionCountByDifficulty,
		usedQuestionCount: themeBean.usedQuestionCount,
	};
}
