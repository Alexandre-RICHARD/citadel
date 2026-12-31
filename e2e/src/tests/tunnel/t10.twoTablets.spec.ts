import { expect, test } from "@playwright/test";

import { openOtherBrowser } from "../../helpers/browser/openOtherBrowser.ts";
import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { openSite } from "../../helpers/navigation/openSite.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededAnswer } from "../../helpers/tunnel/seededAnswer.ts";
import { seededStatement } from "../../helpers/tunnel/seededStatement.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { logIn } from "../../steps/logIn.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";
import { startTunnelGame } from "../../steps/tunnel/startTunnelGame.ts";

test.describe("Le Tunnel", () => {
	test("T10 : la fiche de secours, deux tablettes sur la même partie (l'action d'un écran en retard est refusée, puis il se met à jour), et la reprise après un rechargement de la tablette et de la TV", async ({
		page: tablet,
		browser,
	}) => {
		const identity = await createConnectedAccount(tablet, "tablettes");
		const [cinema, espace] = await seedTunnelBank(tablet, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(tablet, {
			name: "Soirée T10",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: [] },
				{ name: "Les Bleus", color: "blue", members: [] },
			],
		});
		await openTunnelMenu(tablet);
		await openTunnelGame(tablet, "Soirée T10");

		await test.step("La fiche de secours s'ouvre dans un nouvel onglet : toutes les questions tirées, avec leur réponse, prêtes à imprimer", async () => {
			const opened = tablet.context().waitForEvent("page");
			await tablet.getByRole("link", { name: "Fiche de secours" }).click();
			const sheet = await opened;
			await expect(
				sheet.getByText(`Fiche de secours · code ${game.code}`),
			).toBeVisible();
			await expect(
				sheet.getByText(seededStatement(espace.name, 4)),
			).toBeVisible();
			await expect(sheet.getByText(seededAnswer(cinema.name, 3))).toBeVisible();
			await expect(
				sheet.getByRole("button", { name: "Imprimer" }),
			).toBeVisible();
			await sheet.close();
		});

		await startTunnelGame(tablet);
		const tv = await openPlayerScreen(
			browser,
			`/tunnel/play/${game.code}`,
			"tv",
		);

		const otherDevice = await openOtherBrowser(browser);
		// Une tablette dont le flux ne passe plus (Wi-Fi capricieux) : elle ne voit pas les actions de l'autre
		await otherDevice.route("**/api/tunnel/games/*/stream", (route) =>
			route.abort(),
		);
		const lagging = await otherDevice.newPage();

		await test.step("Le présentateur se connecte sur une seconde tablette et ouvre la même partie", async () => {
			await openSite(lagging);
			await openTunnelMenu(lagging);
			// La connexion part du menu du Tunnel et y ramène
			await lagging.getByRole("link", { name: "Se connecter" }).click();
			await logIn(lagging, identity);
			await openTunnelGame(lagging, "Soirée T10");
			await expect(
				lagging.getByRole("heading", { name: "Choisir le thème de l’équipe" }),
			).toBeVisible();
		});

		await test.step("La première tablette choisit Cinéma ; la seconde, en retard, choisit Espace : refusé, puis elle se met à jour", async () => {
			await chooseTheme(tablet, cinema.name);
			const espaceTile = lagging
				.getByRole("listitem")
				.filter({ hasText: espace.name })
				.getByRole("button");
			await espaceTile.click();
			await espaceTile.click();
			await expect(
				lagging.getByText(
					/une autre action vient de passer, l'écran se met à jour/,
				),
			).toBeVisible();
			await expect(
				lagging.getByRole("button", { name: "Afficher la question" }),
			).toBeVisible();
			await expect(
				lagging.getByText(seededStatement(cinema.name, 1)),
			).toBeVisible();
		});

		await test.step("Question affichée, la tablette et la TV se rechargent : chacune retrouve exactement où en était la partie", async () => {
			await showQuestion(tablet);
			await tablet.reload();
			await expect(
				tablet.getByRole("button", { name: /^Juste/ }),
			).toBeVisible();
			await expect(
				tablet.getByText(seededAnswer(cinema.name, 1)),
			).toBeVisible();
			await tv.reload();
			await expect(tv.getByText(seededStatement(cinema.name, 1))).toBeVisible();
		});

		await test.step("Le jeu continue depuis la tablette rechargée : « Juste » arrive à la TV", async () => {
			await judgeAnswer(tablet, "Juste");
			await expect(tv.getByText(/Juste ! \+1/)).toBeVisible();
		});
	});
});
