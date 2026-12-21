import type { GameItemsEnum } from "../../enums/gameItems.enum";

// Les icônes du jeu, nommées comme les objets : Vite les publie toutes, et la page les charge au fil du défilement
const ICONS = import.meta.glob<string>("../../assets/gameItems/*.png", {
	eager: true,
	import: "default",
});

export function getItemIcon(item: GameItemsEnum): string | undefined {
	return ICONS[`../../assets/gameItems/${item}.png`];
}
