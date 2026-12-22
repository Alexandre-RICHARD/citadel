import type { Browser, Page } from "@playwright/test";

import { E2EUrlEnum } from "../../dictionaries/e2eUrl.enum.ts";
import { openOtherBrowser } from "../browser/openOtherBrowser.ts";

// La TV du salon suit le présentateur ; le téléphone d'un joueur s'ouvre sur l'accueil en navigation libre
const SCREENS = {
	tv: { width: 1920, height: 1080 },
	phone: { width: 390, height: 844 },
} as const;

/**
 * Un appareil des joueurs, sans compte (un autre navigateur), ouvre l'écran d'une partie : la TV avec le lien de
 * l'invitation, un téléphone en scannant le QR code. `path` : le chemin lu sur la page du présentateur
 * (`/tunnel/play/<code>`), ou celui de la saisie du code (`/tunnel/play`). Rend la page de cet appareil
 */
export async function openPlayerScreen(
	browser: Browser,
	path: string,
	screen: keyof typeof SCREENS,
): Promise<Page> {
	const context = await openOtherBrowser(browser);
	const page = await context.newPage();
	await page.setViewportSize(SCREENS[screen]);
	await page.goto(`${E2EUrlEnum.SITE_URL}${path}`);
	return page;
}
