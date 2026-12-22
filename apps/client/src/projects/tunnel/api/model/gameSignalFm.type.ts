import type { HostSignalFm } from "./hostSignalFm.type";

// Le dernier message éphémère reçu par un écran joueurs, avec son heure d'arrivée sur l'horloge de l'écran
export type GameSignalFm = { signal: HostSignalFm; receivedAtMs: number };
