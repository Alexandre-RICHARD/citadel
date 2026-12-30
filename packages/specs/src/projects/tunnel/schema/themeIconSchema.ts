import { z } from "zod";

import { ValidationIssueCodeEnum } from "../../../specUtils/error/validationIssueCode.enum.ts";
import { isSingleEmoji } from "../helper/themeIcon/isSingleEmoji.ts";

const THEME_ICON_MAX_LENGTH = 32;

export function themeIconSchema(label: string) {
	return (
		z
			.string({ message: `${label} should be a string` })
			.trim()
			.max(THEME_ICON_MAX_LENGTH, {
				message: `${label} should contain at most ${THEME_ICON_MAX_LENGTH} characters`,
			})
			// Vide : le thème n'a pas d'emoji
			.refine((value) => value === "" || isSingleEmoji(value), {
				message: `${label} should be a single emoji`,
				params: { code: ValidationIssueCodeEnum.INVALID_FORMAT },
			})
	);
}
