import { useEffect, useEffectEvent } from "react";

type Shortcuts = {
	// Échap : fermer le formulaire
	onEscape: () => void;
	// Ctrl + Entrée (Cmd + Entrée sur Mac) : enregistrer, depuis n'importe quel champ
	onSubmit?: () => void;
};

// Les raccourcis d'un formulaire ouvert, écoutés sur la page : ils marchent quel que soit le champ qui a le focus
export function useFormShortcuts({ onEscape, onSubmit }: Shortcuts): void {
	// Lit toujours les dernières fonctions, sans réabonner l'écouteur à chaque rendu
	const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
		if (event.key === "Escape") onEscape();
		if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
			event.preventDefault();
			onSubmit?.();
		}
	});

	useEffect(() => {
		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, []);
}
