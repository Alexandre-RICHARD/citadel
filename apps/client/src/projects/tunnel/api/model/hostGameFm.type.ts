import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum";

import type { LocalTimerFm } from "./localTimerFm.type";

type HostPlay = NonNullable<HostGameDto["play"]>;

/**
 * La partie vue par son présentateur. Les heures du serveur sont ramenées à l'horloge de l'écran (en millisecondes) :
 * le chrono et le décompte de l'annulation tombent à zéro en même temps sur la tablette et la TV
 */
export type HostGameFm = Omit<
	HostGameDto,
	"play" | "undoable" | "serverNow" | "startedAt"
> & {
	startedAtMs: number | null;
	play: (Omit<HostPlay, "timer"> & { timer: LocalTimerFm | null }) | null;
	undoable: { type: GameEventTypeEnum; expiresAtMs: number } | null;
};
