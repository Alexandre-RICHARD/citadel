import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { openOtherBrowser } from "../../helpers/browser/openOtherBrowser.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

test.describe("Le Tunnel", () => {
	test("T2 : import et export : l'aperçu situe chaque erreur, un CSV s'importe, l'export JSON et CSV se réimporte tel quel, et le thème privé d'un autre compte est refusé", async ({
		page,
		browser,
	}) => {
		await createConnectedAccount(page, "importe");
		const [cinema] = await seedTunnelBank(page, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
		]);
		await openTunnelMenu(page);
		const source = page.getByLabel("Le fichier");

		await test.step("La page donne l'identifiant de chaque thème, celui que l'import attend", async () => {
			await page.getByRole("link", { name: /Importer et exporter/ }).click();
			await expect(
				page.getByRole("heading", { level: 1, name: "Importer et exporter" }),
			).toBeVisible();
			await expect(
				page.getByRole("listitem").filter({ hasText: "Cinéma" }),
			).toContainText(String(cinema.id));
		});

		await test.step("Un JSON fautif : chaque erreur est située, et rien ne s'importe", async () => {
			await source.fill(
				JSON.stringify({
					format: "le-tunnel",
					version: 1,
					themes: [
						{
							theme_id: 999_999,
							questions: [{ difficulty: 1, statement: "Q ?", answer: "R" }],
						},
						{
							theme_id: cinema.id,
							questions: [{ difficulty: 9, statement: "Q ?", answer: "R" }],
						},
					],
				}),
			);
			await expect(
				page.getByText("2 erreurs à corriger avant d’importer"),
			).toBeVisible();
			await expect(
				page.getByText(
					/le thème 999999 n'existe pas, ou c'est le thème privé de quelqu'un d'autre/,
				),
			).toBeVisible();
			await expect(page.getByText(/le niveau n'est pas valide/)).toBeVisible();
			await expect(
				page.getByRole("button", { name: /^Importer \d/ }),
			).toBeDisabled();
		});

		await test.step("Un CSV collé : une ligne par question, aperçu par niveau, puis import", async () => {
			await source.fill(
				[
					"theme_id;difficulty;statement;answer;explanation",
					`${cinema.id};1;"Qui a réalisé « Alien ; le huitième passager » ?";Ridley Scott;`,
					`${cinema.id};2;Quel film a remporté la première Palme d'or ?;La Bataille du rail;En **1946**.`,
				].join("\n"),
			);
			await page.getByRole("button", { name: "Importer 2 questions" }).click();
			await expect(page.getByRole("status")).toHaveText(
				/2 questions importées\./,
			);
		});

		let exportedJsonPath = "";

		await test.step("Exporter Cinéma en CSV, puis toute la banque en JSON : 6 questions, au format de l'import", async () => {
			await page
				.getByLabel("Questions à exporter")
				.selectOption({ label: "Cinéma (6)" });
			const csvDownload = page.waitForEvent("download");
			await page.getByRole("button", { name: "Exporter en CSV" }).click();
			const csv = await readFile(await (await csvDownload).path(), "utf8");
			expect(csv).toContain("theme_id;difficulty;statement;answer;explanation");
			expect(csv).toContain("« Alien ; le huitième passager »");

			await page
				.getByLabel("Questions à exporter")
				.selectOption({ label: "Toute ma banque" });
			const jsonDownload = page.waitForEvent("download");
			await page.getByRole("button", { name: "Exporter en JSON" }).click();
			exportedJsonPath = await (await jsonDownload).path();
			const exported = JSON.parse(await readFile(exportedJsonPath, "utf8")) as {
				format: string;
				themes: { theme_id: number; questions: unknown[] }[];
			};
			expect(exported.format).toBe("le-tunnel");
			expect(exported.themes).toHaveLength(1);
			expect(exported.themes[0]?.theme_id).toBe(cinema.id);
			expect(exported.themes[0]?.questions).toHaveLength(6);
		});

		await test.step("Le fichier exporté, choisi tel quel : il se réimporte, et le thème compte 4 questions faciles", async () => {
			await page
				.getByLabel("Choisir un fichier .json ou .csv")
				.setInputFiles(exportedJsonPath);
			await page.getByRole("button", { name: "Importer 6 questions" }).click();
			await expect(page.getByRole("status")).toHaveText(
				/6 questions importées\./,
			);
			await page
				.getByRole("status")
				.getByRole("link", { name: "Voir les thèmes" })
				.click();
			await expect(page.getByTitle("Facile : 4 questions")).toBeVisible();
		});

		await test.step("Un autre compte colle cet export : le thème privé de Cinéma lui est inconnu", async () => {
			const otherBrowser = await openOtherBrowser(browser);
			const other = await otherBrowser.newPage();
			await createConnectedAccount(other, "voisin");
			await openTunnelMenu(other);
			await other.getByRole("link", { name: /Importer et exporter/ }).click();
			await other
				.getByLabel("Choisir un fichier .json ou .csv")
				.setInputFiles(exportedJsonPath);
			await expect(
				other.getByText(
					new RegExp(
						`le thème ${cinema.id} n'existe pas, ou c'est le thème privé de quelqu'un d'autre`,
					),
				),
			).toBeVisible();
			await expect(
				other.getByRole("button", { name: /^Importer \d/ }),
			).toBeDisabled();
		});
	});
});
