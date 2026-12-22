import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum";

// Raisons des codes métier, après « Impossible de … : »
export const tunnelErrorReasons: Record<TunnelErrorCodeEnum, string> = {
	[TunnelErrorCodeEnum.THEME_NOT_FOUND]: "ce thème n'existe plus",
	[TunnelErrorCodeEnum.THEME_NAME_TAKEN]: "un thème du même nom existe déjà",
	[TunnelErrorCodeEnum.QUESTION_NOT_FOUND]: "cette question n'existe plus",
};
