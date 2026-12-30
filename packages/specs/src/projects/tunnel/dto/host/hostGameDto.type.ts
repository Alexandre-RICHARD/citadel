import type { GameStatusEnum } from "../../enum/gameStatus.enum.ts";
import type { SceneEnum } from "../../enum/scene.enum.ts";
import type { GameSettingsDto } from "../game/gameSettingsDto.type.ts";
import type { TierStatusDto } from "../game/tierStatusDto.type.ts";
import type { GameStatsDto } from "../stats/gameStatsDto.type.ts";
import type { HostPlayDto } from "./hostPlayDto.type.ts";
import type { HostTeamDto } from "./hostTeamDto.type.ts";
import type { HostThemeDto } from "./hostThemeDto.type.ts";
import type { TurnEndDto } from "./turnEndDto.type.ts";
import type { UndoableActionDto } from "./undoableActionDto.type.ts";

// Toute la partie, pour son présentateur seulement. play : vide en brouillon.
// lastSeq : le numéro du dernier événement, renvoyé avec chaque action de jeu (un double appui arrive périmé).
// scene : ce qu'affiche la TV. isPlaySceneCovered : les règles, le plateau ou le classement recouvrent une scène du
// jeu, à laquelle le présentateur peut revenir. turnEnd : le tour qui vient de finir, jusqu'à ce qu'il passe à la suite. viewerCount : les écrans joueurs connectés. serverNow : l'heure du serveur, d'où
// l'écran déduit l'écart avec sa propre horloge pour le chrono. tiers : vide en brouillon. cheatAttemptCount : les
// tentatives de triche depuis le démarrage du serveur (le « i » rougit quand il augmente). freePlay : le hors
// compétition a été ouvert (le statut reste « verrouillée » ; les scores restent ceux du verrouillage). stats :
// remplies une fois le résultat verrouillé
export type HostGameDto = {
	id: number;
	name: string;
	code: string;
	recapToken: string;
	status: GameStatusEnum;
	freePlay: boolean;
	settings: GameSettingsDto;
	drawnAt: string | null;
	startedAt: string | null;
	themes: HostThemeDto[];
	teams: HostTeamDto[];
	play: HostPlayDto | null;
	tiers: TierStatusDto | null;
	lastSeq: number;
	undoable: UndoableActionDto | null;
	scene: SceneEnum;
	isPlaySceneCovered: boolean;
	turnEnd: TurnEndDto | null;
	viewerCount: number;
	cheatAttemptCount: number;
	stats: GameStatsDto | null;
	serverNow: string;
};
