import type { UpdateThemeBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeBodyDto.type.ts";
import type { UpdateThemePathParamDto } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemePathParamDto.type.ts";

import type { UpdateThemeBean } from "../../../bean/updateThemeBean.type.ts";

export function fromUpdateThemeDtoToUpdateThemeBean(
	updateThemePathParamDto: UpdateThemePathParamDto,
	updateThemeBodyDto: UpdateThemeBodyDto,
): UpdateThemeBean {
	return {
		id: updateThemePathParamDto.id,
		name: updateThemeBodyDto.name,
		icon: updateThemeBodyDto.icon,
		color: updateThemeBodyDto.color,
	};
}
