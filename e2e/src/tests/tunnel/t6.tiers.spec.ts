import { expect, test } from "@playwright/test";

import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { expectTurnOf } from "../../helpers/tunnel/expectTurnOf.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { moveOn } from "../../helpers/tunnel/moveOn.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";
import { startTunnelGame } from "../../steps/tunnel/startTunnelGame.ts";

// Deux thèmes semés : 22 points possibles. Deux équipes et un premier palier à 10 % : paliers à 10, 46, 82 et 120 %,
// soit des cibles de 2, 6, 10 et 14 points
test.describe("Le Tunnel", () => {
	test("T6 : paliers et fin de partie : le palier met la partie en pause, son menu s'affiche à la TV ; continuer s'annule ; la question extrême s'annonce ; accepter la fin termine, et s'annule aussi", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "paliers");
		const [cinema, espace] = await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(host, {
			name: "Soirée T6",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: [] },
				{ name: "Les Bleus", color: "blue", members: [] },
			],
			firstTierPercent: 10,
		});
		await openTunnelMenu(host);
		await openTunnelGame(host, "Soirée T6");
		const tv = await openPlayerScreen(
			browser,
			`/tunnel/play/${game.code}`,
			"tv",
		);
		await startTunnelGame(host);

		await test.step("Les Rouges encaissent 3 points : premier palier (cible 2), la TV garde d'abord l'encaissement", async () => {
			await chooseTheme(host, cinema.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host.getByRole("button", { name: "Continuer" }).click();
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 3" })
				.click();
			await expect(
				host.getByRole("heading", {
					name: "Palier 10 % atteint par Les Rouges",
				}),
			).toBeVisible();
			await expect(host.getByText(/^Cible : 2 points\./)).toBeVisible();
			await expect(tv.getByText("encaisse")).toBeVisible();
		});

		await test.step("Le menu du palier à la TV, « Continuer le quiz », puis l'annulation ramène au palier", async () => {
			await host
				.getByRole("button", { name: "Afficher le menu à la TV" })
				.click();
			await expect(tv.getByText("Continuer le quiz")).toBeVisible();
			await expect(tv.getByText("Accepter la fin")).toBeVisible();
			await host.getByRole("button", { name: "Continuer le quiz" }).click();
			await expectTurnOf(host, "Les Bleus");
			await host
				.getByRole("button", { name: "Annuler « Continuer » au palier" })
				.click();
			await expect(
				host.getByRole("heading", {
					name: "Palier 10 % atteint par Les Rouges",
				}),
			).toBeVisible();
			await host.getByRole("button", { name: "Continuer le quiz" }).click();
			await expectTurnOf(host, "Les Bleus");
		});

		await test.step("Les Bleus encaissent la difficile (3) ; aux Rouges, la question extrême s'annonce à la TV, et ils se trompent", async () => {
			await chooseTheme(host, cinema.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 3" })
				.click();
			await moveOn(host);
			await expectTurnOf(host, "Les Rouges");

			await chooseTheme(host, cinema.name);
			await expect(tv.getByText("Question extrême")).toBeVisible();
			await showQuestion(host);
			await judgeAnswer(host, "Faux");
			await expect(tv.getByText("Faux", { exact: true })).toBeVisible();
			await moveOn(host);
		});

		await test.step("Les Bleus réussissent l'extrême avec un bonus : Cinéma terminé, la cagnotte s’encaisse seule : 9 points, deuxième palier (cible 6)", async () => {
			await chooseTheme(host, cinema.name);
			await showQuestion(host);
			await judgeAnswer(host, "Bonus");
			// La dernière question du thème encaisse d’elle-même la cagnotte
			await expect(
				host.getByRole("heading", {
					name: "Palier 46 % atteint par Les Bleus",
				}),
			).toBeVisible();
			await expect(host.getByText(/^Cible : 6 points\./)).toBeVisible();
		});

		await test.step("« On n’en peut plus » termine la partie : classement à la TV ; l'annulation rend le palier", async () => {
			await host.getByRole("button", { name: "On n’en peut plus" }).click();
			await expect(
				host.getByRole("heading", { name: "La partie est terminée" }),
			).toBeVisible();
			await expect(
				tv.getByRole("heading", { name: "Classement" }),
			).toBeVisible();
			await expect(
				tv.getByRole("listitem").filter({ hasText: "Les Bleus" }),
			).toContainText("9");
			await host
				.getByRole("button", { name: "Annuler la fin de partie" })
				.click();
			await expect(
				host.getByRole("heading", {
					name: "Palier 46 % atteint par Les Bleus",
				}),
			).toBeVisible();
		});

		await test.step("« Dévorer le quiz » : la partie reprend, Cinéma est terminé et ne se choisit plus", async () => {
			await host.getByRole("button", { name: "Dévorer le quiz" }).click();
			await expectTurnOf(host, "Les Rouges");
			const cinemaTile = host
				.getByRole("listitem")
				.filter({ hasText: cinema.name })
				.getByRole("button");
			await expect(cinemaTile).toBeDisabled();
			await expect(cinemaTile).toContainText("Terminé");
		});
	});
});
