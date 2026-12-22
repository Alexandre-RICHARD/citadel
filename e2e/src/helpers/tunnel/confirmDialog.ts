import { expect, type Page } from "@playwright/test";

/**
 * Dans la fenêtre de confirmation ouverte : vérifie son titre s'il est donné, puis clique le bouton qui confirme
 * (« Lancer », « Terminer », « Supprimer »…)
 */
export async function confirmDialog(
	page: Page,
	confirmLabel: string,
	title?: string | RegExp,
): Promise<void> {
	const dialog = page.locator("dialog[open]");
	if (title !== undefined)
		await expect(dialog.getByRole("heading", { name: title })).toBeVisible();
	await dialog.getByRole("button", { name: confirmLabel, exact: true }).click();
	await expect(dialog).toHaveCount(0);
}
