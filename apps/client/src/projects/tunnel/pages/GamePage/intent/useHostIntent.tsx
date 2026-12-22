import { useContext } from "react";

import type { HostIntent } from "./hostIntent.type";
import { HostIntentContext } from "./hostIntentContext";

// Le jeu « à vue » de la console ; seulement sous HostIntentProvider
export function useHostIntent(): HostIntent {
	const intent = useContext(HostIntentContext);
	if (intent === null)
		throw new Error("useHostIntent must be used within HostIntentProvider");
	return intent;
}
