import { expect, test } from "@playwright/test";

import { openSite } from "../../helpers/navigation/openSite.ts";
import { registerWithCode } from "../../steps/registerWithCode.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

test.describe("Le Tunnel", () => {
	test("T11 : le menu sans compte : lire les règles, s'inscrire et revenir au Tunnel, puis se déconnecter sur place", async ({
		page,
	}) => {
		await openSite(page);
		await openTunnelMenu(page);
		const menu = page.getByRole("navigation", { name: "Menu du Tunnel" });

		await test.step("Les règles se lisent sans compte, puis « Retour au menu »", async () => {
			await menu.getByRole("link", { name: /Règles du jeu/ }).click();
			await expect(
				page.getByRole("heading", { name: "Les règles du Tunnel" }),
			).toBeVisible();
			await expect(
				page.getByRole("heading", { name: "Le vol de points" }),
			).toBeVisible();
			await page.getByRole("link", { name: "Retour au menu" }).click();
			await expect(menu.getByRole("link", { name: /Mes parties/ })).toHaveCount(
				0,
			);
		});

		await test.step("« Me créer un compte ou me connecter » : l'inscription finie, retour au menu, avec ses parties", async () => {
			await menu.getByRole("link", { name: /Me créer un compte/ }).click();
			await registerWithCode(page, { label: "menu" });
			await page.getByRole("button", { name: "Passer cette étape" }).click();
			await expect(page).toHaveURL(/\/tunnel$/);
			await expect(
				menu.getByRole("link", { name: /Mes parties/ }),
			).toBeVisible();
			await expect(
				menu.getByRole("link", { name: /Me créer un compte/ }),
			).toHaveCount(0);
		});

		await test.step("« Se déconnecter » : le menu reste affiché, sans ses parties", async () => {
			await page.getByRole("button", { name: "Se déconnecter" }).click();
			await expect(
				page.getByRole("link", { name: "Se connecter", exact: true }),
			).toBeVisible();
			await expect(menu.getByRole("link", { name: /Mes parties/ })).toHaveCount(
				0,
			);
		});
	});
});
