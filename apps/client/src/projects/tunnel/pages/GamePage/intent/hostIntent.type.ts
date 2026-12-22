import type { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";

import type { GameActionFm } from "../../../api/model/gameActionFm.type";
import type { DialogRequest } from "./dialogRequest.type";

/**
 * Le jeu « à vue » de la console. trigger : un bouton s'illumine une seconde (à la TV aussi) avant que l'action parte ;
 * le retoucher annule. confirm : une fenêtre de confirmation, reflétée à la TV. busy : une intention, une fenêtre ou
 * une action en cours ; tout autre appui est ignoré
 */
export type HostIntent = {
	pendingIntent: HostIntentEnum | null;
	busy: boolean;
	trigger: (intent: HostIntentEnum, action: GameActionFm) => void;
	confirm: (request: DialogRequest) => void;
	// Une action sans intention ni fenêtre (scène, chrono…)
	play: (action: GameActionFm) => void;
};
