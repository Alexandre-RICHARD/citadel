import { expect, type Page } from "@playwright/test";

/**
 * Console du présentateur : « Afficher la question » (une seconde d'intention, annoncée à la TV), puis attend les
 * boutons de jugement
 */
export async function showQuestion(host: Page): Promise<void> {
	await host.getByRole("button", { name: "Afficher la question" }).click();
	await expect(host.getByRole("button", { name: /^Juste/ })).toBeVisible();
}
