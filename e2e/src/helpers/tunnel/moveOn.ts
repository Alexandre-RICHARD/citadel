import { expect, type Page } from "@playwright/test";

/** Console du présentateur, le résultat d'un tour affiché : « Passer à la suite », puis attend le choix du thème */
export async function moveOn(host: Page): Promise<void> {
	await host.getByRole("button", { name: "Passer à la suite" }).click();
	await expect(
		host.getByRole("heading", { name: "Choisir le thème de l’équipe" }),
	).toBeVisible();
}
