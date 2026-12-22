import type { CreateThemeBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeBodyDto.type.ts";

import type { ThemeFieldsBean } from "../../../bean/themeFieldsBean.type.ts";

export function fromCreateThemeDtoToThemeFieldsBean(
	createThemeBodyDto: CreateThemeBodyDto,
): ThemeFieldsBean {
	return {
		name: createThemeBodyDto.name,
		icon: createThemeBodyDto.icon,
		color: createThemeBodyDto.color,
	};
}
