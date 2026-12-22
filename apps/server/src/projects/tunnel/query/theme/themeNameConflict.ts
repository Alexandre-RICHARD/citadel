import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { ConflictError } from "../../../../error/ConflictError.ts";

// La contrainte uq_tunnel_theme_user_name de V031 : deux thèmes d'un compte ne portent pas le même nom
export function themeNameConflict(name: string): ConflictError {
	return new ConflictError(
		TunnelErrorCodeEnum.THEME_NAME_TAKEN,
		`A theme named ${name} already exists`,
	);
}
