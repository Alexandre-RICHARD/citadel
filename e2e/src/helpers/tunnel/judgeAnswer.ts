import { expect, type Page } from "@playwright/test";

/**
 * Console du présentateur, la question affichée : juge la réponse (« Juste », « Faux » ou « Bonus », après la seconde
 * d'intention), puis attend que les boutons de jugement laissent place à la suite
 */
export async function judgeAnswer(
	host: Page,
	verdict: "Juste" | "Faux" | "Bonus",
): Promise<void> {
	await host.getByRole("button", { name: new RegExp(`^${verdict}`) }).click();
	await expect(host.getByRole("button", { name: /^Juste/ })).toHaveCount(0);
}
