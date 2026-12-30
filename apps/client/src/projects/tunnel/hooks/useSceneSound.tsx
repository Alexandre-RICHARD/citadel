import { useEffect, useRef } from "react";

import type { PublicGameFm } from "../api/model/publicGameFm.type";
import { findSceneSounds } from "../helper/sound/findSceneSounds";
import { playSceneSounds } from "../helper/sound/sceneSounds";

// Ce qui distingue une scène d'une autre, sans le chrono qui bouge à chaque pause ou ajout de temps
function sceneKey(scene: PublicGameFm["scene"]): string {
	const { type } = scene;
	return JSON.stringify({ ...scene, type, timer: undefined });
}

/**
 * Joue le bruitage d'une scène quand elle apparaît, une seule fois. Pas au chargement de la page : un écran rechargé
 * ne rejoue pas la victoire
 */
export function useSceneSound(scene: PublicGameFm["scene"]): void {
	const key = sceneKey(scene);
	const previousKey = useRef(key);
	useEffect(() => {
		if (previousKey.current === key) return;
		previousKey.current = key;
		playSceneSounds(findSceneSounds(scene));
	}, [key, scene]);
}
