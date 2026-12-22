import { expect, type Page, test } from "@playwright/test";

import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";

/** Sur la page d'une partie prête : la lance après confirmation, et attend la console au choix du thème */
export async function startTunnelGame(host: Page): Promise<void> {
	await test.step("Lancer la partie", async () => {
		await host.getByRole("button", { name: "Lancer la partie" }).click();
		await confirmDialog(host, "Lancer", "Lancer la partie ?");
		await expect(
			host.getByRole("heading", { name: "Choisir le thème de l’équipe" }),
		).toBeVisible();
	});
}
