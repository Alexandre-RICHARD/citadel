import { expect, test } from "@playwright/test";

import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { moveOn } from "../../helpers/tunnel/moveOn.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededStatement } from "../../helpers/tunnel/seededStatement.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

test.describe("Le Tunnel", () => {
	test("T4 : une partie complète, de la TV qui attend à la victoire : cagnotte, erreur, annulation, vol de points, ajustement et verrouillage, suivis à la TV et sur un téléphone", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "hote");
		const [cinema, espace] = await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(host, {
			name: "Soirée T4",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: ["Camille", "Bruno"] },
				{ name: "Les Bleus", color: "blue", members: ["Dana"] },
			],
		});

		await openTunnelMenu(host);
		await openTunnelGame(host, "Soirée T4");

		const tv = await openPlayerScreen(
			browser,
			`/tunnel/play/${game.code}`,
			"tv",
		);

		await test.step("La TV ouvre le lien de l'invitation : la préparation, avec les équipes et leurs membres", async () => {
			await expect(tv.getByText("Ordre de passage")).toBeVisible();
			await expect(tv.getByText("Les Rouges")).toBeVisible();
			await expect(tv.getByText("Camille")).toBeVisible();
		});

		await test.step("Lancer la partie : la console passe au choix du thème, la TV au plateau des Rouges", async () => {
			await host.getByRole("button", { name: "Lancer la partie" }).click();
			await confirmDialog(host, "Lancer");
			await expect(
				host.getByRole("heading", { name: "Choisir le thème de l’équipe" }),
			).toBeVisible();
			await expect(tv.getByText("choisit un thème")).toBeVisible();
			await expect(tv.getByText("Les Rouges").first()).toBeVisible();
		});

		await test.step("Les Rouges réussissent la question facile de Cinéma : « Juste ! +1 » à la TV, cagnotte de 1", async () => {
			await chooseTheme(host, cinema.name);
			await showQuestion(host);
			await expect(tv.getByText(seededStatement(cinema.name, 1))).toBeVisible();
			await judgeAnswer(host, "Juste");
			await expect(tv.getByText(/Juste ! \+1/)).toBeVisible();
			await expect(host.getByText("Cagnotte de Cinéma : 1")).toBeVisible();
		});

		await test.step("Ils continuent et se trompent ; le jugement s'annule, puis « Faux » à nouveau : le tour passe aux Bleus, la cagnotte reste", async () => {
			await host.getByRole("button", { name: "Continuer" }).click();
			await showQuestion(host);
			await expect(tv.getByText(seededStatement(cinema.name, 2))).toBeVisible();
			await judgeAnswer(host, "Faux");
			await host.getByRole("button", { name: "Annuler le jugement" }).click();
			await expect(host.getByRole("button", { name: /^Faux/ })).toBeVisible();
			await judgeAnswer(host, "Faux");
			await expect(host.getByRole("heading", { name: "Faux" })).toBeVisible();
			await expect(tv.getByText("Faux", { exact: true })).toBeVisible();
			await expect(
				tv.getByText("La cagnotte de Cinéma reste en jeu"),
			).toBeVisible();
			await moveOn(host);
			await expect(
				host.getByRole("listitem").filter({ hasText: cinema.name }),
			).toContainText("cagnotte 1");
			await expect(tv.getByText("choisit un thème")).toBeVisible();
		});

		await test.step("Les Bleus reprennent Cinéma, un bonus, et encaissent la cagnotte des Rouges : vol de points à la TV", async () => {
			await chooseTheme(host, cinema.name);
			await expect(tv.getByText("Les Bleus").first()).toBeVisible();
			await showQuestion(host);
			await judgeAnswer(host, "Bonus");
			await expect(tv.getByText(/Bonus ! \+3/)).toBeVisible();
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 4" })
				.click();
			await expect(tv.getByText("Vol de points")).toBeVisible();
			await moveOn(host);
		});

		await test.step("Les Rouges encaissent 1 point dans Espace, puis la partie se termine : classement à la TV", async () => {
			await chooseTheme(host, espace.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 1" })
				.click();
			await moveOn(host);
			await host.getByRole("button", { name: "Terminer la partie" }).click();
			await confirmDialog(host, "Terminer");
			await expect(
				host.getByRole("heading", { name: "La partie est terminée" }),
			).toBeVisible();
			await expect(
				tv.getByRole("heading", { name: "Classement" }),
			).toBeVisible();
			await expect(
				tv.getByRole("listitem").filter({ hasText: "Les Bleus" }),
			).toContainText("4");
			await expect(
				tv.getByRole("listitem").filter({ hasText: "Les Rouges" }),
			).toContainText("1");
		});

		await test.step("Deux points de jeu bonus aux Rouges, affichés à la TV, puis le résultat se verrouille : victoire des Bleus", async () => {
			await host.getByLabel("Équipe").selectOption({ label: "Les Rouges" });
			await host.getByLabel("Points (négatif pour retirer)").fill("2");
			await host.getByLabel("Motif").fill("Jeu bonus");
			await host.getByRole("button", { name: "Ajuster", exact: true }).click();
			await confirmDialog(host, "Ajuster");
			await expect(tv.getByText(/\+2 Jeu bonus/)).toBeVisible();
			await expect(
				tv.getByRole("listitem").filter({ hasText: "Les Rouges" }),
			).toContainText("3");
			await host
				.getByRole("button", { name: "Verrouiller le résultat" })
				.click();
			await confirmDialog(host, "Verrouiller");
			await expect(
				host.getByRole("heading", { name: "Résultat verrouillé" }),
			).toBeVisible();
			await expect(tv.getByText("Victoire", { exact: true })).toBeVisible();
			await expect(tv.getByText("Les Bleus").first()).toBeVisible();
		});

		await test.step("Un joueur tape le code en minuscules sur son téléphone : il arrive sur la partie et voit la victoire", async () => {
			const phone = await openPlayerScreen(browser, "/tunnel/play", "phone");
			await phone.getByLabel("Code de la partie").fill(game.code.toLowerCase());
			await phone.getByRole("button", { name: "Rejoindre" }).click();
			await expect(phone).toHaveURL(new RegExp(`/tunnel/play/${game.code}`));
			await phone.getByRole("tab", { name: "Classement" }).click();
			await expect(
				phone.getByRole("listitem").filter({ hasText: "Les Bleus" }),
			).toContainText("4");
		});
	});
});
