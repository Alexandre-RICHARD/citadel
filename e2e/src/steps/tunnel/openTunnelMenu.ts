import { expect, type Page, test } from "@playwright/test";

import { openProjectFromHomepage } from "../../helpers/navigation/openProjectFromHomepage.ts";

/** Depuis la homepage, connecté : ouvre le Tunnel et attend son menu */
export async function openTunnelMenu(page: Page): Promise<void> {
	await test.step("Ouvrir le Tunnel depuis la homepage", async () => {
		await openProjectFromHomepage(page, "Le Tunnel");
		await expect(
			page.getByRole("navigation", { name: "Menu du Tunnel" }),
		).toBeVisible();
	});
}
