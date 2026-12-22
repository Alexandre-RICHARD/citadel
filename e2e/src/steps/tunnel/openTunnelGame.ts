import { expect, type Page, test } from "@playwright/test";

/** Depuis le menu du Tunnel : « Mes parties », puis la partie nommée */
export async function openTunnelGame(
	page: Page,
	gameName: string,
): Promise<void> {
	await test.step(`Ouvrir la partie « ${gameName} » depuis « Mes parties »`, async () => {
		await page.getByRole("link", { name: /Mes parties/ }).click();
		await expect(
			page.getByRole("heading", { level: 1, name: "Mes parties" }),
		).toBeVisible();
		await page.getByRole("link", { name: gameName, exact: true }).click();
		await expect(page.getByText(gameName).first()).toBeVisible();
	});
}
