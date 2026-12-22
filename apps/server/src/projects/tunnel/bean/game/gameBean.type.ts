import type { GameSettingsDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSettingsDto.type.ts";
import type { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";

// La ligne d'une partie, sans ses thèmes, ses équipes ni son journal
export type GameBean = {
	id: number;
	userId: number;
	name: string;
	code: string;
	recapToken: string;
	status: GameStatusEnum;
	settings: GameSettingsDto;
	drawnAt: Date | null;
	startedAt: Date | null;
	createdAt: Date;
};
