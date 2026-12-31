import { expect, type Page, test } from "@playwright/test";

import { openInNewTab } from "../../helpers/navigation/openInNewTab.ts";
import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { moveOn } from "../../helpers/tunnel/moveOn.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededAnswer } from "../../helpers/tunnel/seededAnswer.ts";
import { seededStatement } from "../../helpers/tunnel/seededStatement.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";
import { startTunnelGame } from "../../steps/tunnel/startTunnelGame.ts";

/** Console : l'équipe active réussit la question facile du thème et encaisse aussitôt son point */
async function bankEasyQuestion(host: Page, themeName: string): Promise<void> {
	await chooseTheme(host, themeName);
	await showQuestion(host);
	await judgeAnswer(host, "Juste");
	await host.getByRole("button", { name: "S’arrêter et encaisser 1" }).click();
	await moveOn(host);
}

test.describe("Le Tunnel", () => {
	test("T7 : sur le téléphone d'un joueur : code faux puis bon, navigation libre tenue à jour en direct, relecture d'une question validée ou en suspens, bouton retour, suivi du présentateur, et « Bien essayé » signalé au présentateur", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "joueurs");
		const [cinema, espace] = await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(host, {
			name: "Soirée T7",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: [] },
				{ name: "Les Bleus", color: "blue", members: [] },
			],
		});
		await openTunnelMenu(host);
		await openTunnelGame(host, "Soirée T7");
		await startTunnelGame(host);
		await bankEasyQuestion(host, cinema.name);

		const phone = await openPlayerScreen(browser, "/tunnel/play", "phone");

		await test.step("Un code qui n'existe pas : la partie est introuvable", async () => {
			await phone.getByLabel("Code de la partie").fill("ZZZZ2222");
			await phone.getByRole("button", { name: "Rejoindre" }).click();
			await expect(
				phone.getByText(/aucune partie ne correspond à ce code/),
			).toBeVisible();
		});

		await test.step("Le bon code, recopié en minuscules avec un tiret : l'accueil en navigation libre", async () => {
			await phone.getByRole("link", { name: "Essayer un autre code" }).click();
			const typed =
				`${game.code.slice(0, 4)}-${game.code.slice(4)}`.toLowerCase();
			await phone.getByLabel("Code de la partie").fill(typed);
			await phone.getByRole("button", { name: "Rejoindre" }).click();
			await expect(phone.getByRole("tab", { name: "Thèmes" })).toHaveAttribute(
				"aria-selected",
				"true",
			);
			await expect(
				phone.getByRole("button", { name: "Suivre le présentateur" }),
			).toBeVisible();
		});

		await test.step("Cinéma : la question validée par les Rouges se relit (énoncé, réponse, explication), les autres restent fermées", async () => {
			await phone.getByRole("button", { name: /Cinéma/ }).click();
			const validated = phone.getByRole("link", { name: /Les Rouges · 1 pt/ });
			await expect(validated).toBeVisible();
			await expect(phone.getByText("à jouer").first()).toBeVisible();
			await validated.click();
			await expect(
				phone.getByText(seededStatement(cinema.name, 1)),
			).toBeVisible();
			await expect(phone.getByText(seededAnswer(cinema.name, 1))).toBeVisible();
			await expect(
				phone.getByText(/Une explication pour Cinéma/),
			).toBeVisible();
			await phone.getByRole("link", { name: "Retour à l’accueil" }).click();
		});

		await test.step("Le bouton retour du navigateur ferme le thème, et un autre s'ouvre ensuite", async () => {
			await phone.getByRole("button", { name: /Cinéma/ }).click();
			await expect(
				phone.getByRole("link", { name: /Les Rouges · 1 pt/ }),
			).toBeVisible();
			await phone.goBack();
			await phone.getByRole("button", { name: /Espace/ }).click();
			await expect(phone.getByText("à jouer").first()).toBeVisible();
			await phone.goBack();
			await expect(phone.getByRole("button", { name: /Cinéma/ })).toBeVisible();
		});

		await test.step("Une question réussie mais pas encore encaissée se relit déjà", async () => {
			await chooseTheme(host, espace.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await phone.getByRole("button", { name: /Espace/ }).click();
			await phone.getByRole("link", { name: /en suspens/ }).click();
			await expect(phone.getByText(seededAnswer(espace.name, 1))).toBeVisible();
			await expect(
				phone.getByText("Points pas encore encaissés"),
			).toBeVisible();
			await expect(phone.getByText("Les Bleus")).toBeVisible();
			await phone.getByRole("link", { name: "Retour à l’accueil" }).click();
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 1" })
				.click();
		});

		await test.step("Les Bleus encaissent dans Espace : le téléphone le montre sans recharger, classement compris", async () => {
			await phone.getByRole("button", { name: /Espace/ }).click();
			await expect(
				phone.getByRole("link", { name: /Les Bleus · 1 pt/ }),
			).toBeVisible();
			await phone.getByRole("tab", { name: "Classement" }).click();
			await expect(
				phone.getByRole("listitem").filter({ hasText: "Les Bleus" }),
			).toContainText("1");
			await phone.getByRole("tab", { name: "Règles" }).click();
			await expect(phone.getByText("Choisir un thème").first()).toBeVisible();
		});

		await test.step("Suivre le présentateur : le téléphone montre la scène de la TV, puis revient à l'accueil", async () => {
			await phone
				.getByRole("button", { name: "Suivre le présentateur" })
				.click();
			await expect(phone.getByText("encaisse", { exact: true })).toBeVisible();
			await phone.getByRole("button", { name: "Accueil" }).click();
			await expect(phone.getByRole("tab", { name: "Thèmes" })).toBeVisible();
		});

		await test.step("Le joueur tape l'adresse d'une question pas encore jouée, puis celle des parties du présentateur : « Bien essayé », deux fois", async () => {
			await phone.getByRole("tab", { name: "Thèmes" }).click();
			await phone.getByRole("button", { name: /Cinéma/ }).click();
			const validatedPath =
				(await phone
					.getByRole("link", { name: /Les Rouges · 1 pt/ })
					.getAttribute("href")) ?? "";
			const peek = await openInNewTab(
				phone,
				validatedPath.replace(/questions\/1$/, "questions/2"),
			);
			await expect(
				peek.getByRole("heading", { name: "Bien essayé" }),
			).toBeVisible();
			await expect(peek.getByText(seededStatement(cinema.name, 2))).toHaveCount(
				0,
			);

			const trap = await openInNewTab(phone, "/tunnel/games");
			await expect(
				trap.getByRole("heading", { name: "Bien essayé" }),
			).toBeVisible();
			await trap.getByRole("link", { name: "Revenir à la partie" }).click();
			await expect(trap).toHaveURL(new RegExp(`/tunnel/play/${game.code}`));
		});

		await test.step("Le présentateur est prévenu : le bouton d'infos le signale, et compte deux tentatives", async () => {
			await host
				.getByRole("button", {
					name: "Informations : nouvelle tentative de triche",
				})
				.click();
			await expect(
				host.locator("dl > div").filter({ hasText: "Tentatives de triche" }),
			).toContainText("2");
		});
	});
});
