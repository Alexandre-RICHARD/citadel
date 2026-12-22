import { expect, type Page } from "@playwright/test";

/** Console du présentateur : le bandeau de l'équipe qui joue (« <équipe> · Tour n ») est à `teamName` */
export async function expectTurnOf(
	host: Page,
	teamName: string,
): Promise<void> {
	await expect(host.getByText(/^Tour \d+/).locator("..")).toContainText(
		teamName,
	);
}
