import { expect, type Page } from "@playwright/test";

/**
 * Console du présentateur, au choix du thème : touche le thème (il se surligne à la TV), puis le retouche pour le
 * choisir. Attend la question, prête à être affichée
 */
export async function chooseTheme(
	host: Page,
	themeName: string,
): Promise<void> {
	const theme = host
		.getByRole("listitem")
		.filter({ hasText: themeName })
		.getByRole("button");
	await theme.click();
	await expect(theme).toHaveAttribute("aria-pressed", "true");
	await theme.click();
	await expect(
		host.getByRole("button", { name: "Afficher la question" }),
	).toBeVisible();
}
