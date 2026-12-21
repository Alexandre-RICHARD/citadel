import type { PlayerDto } from "@citadel/specs/src/projects/satisfactory/dto/playerDto.type";

import { toMeters } from "../../helper/exploration/toMeters";
import type { Pose } from "../../type/pose.type";

// Le premier joueur connecté : celui du PC, dans une partie solo
export function playersDtoToPoseMapper(dto: PlayerDto[]): Pose | undefined {
	const player = dto.find(({ Online }) => Online);
	if (!player) return undefined;

	return {
		location: toMeters(player.location),
		heading: player.location.rotation,
		pitch: player.location.pitch,
	};
}
