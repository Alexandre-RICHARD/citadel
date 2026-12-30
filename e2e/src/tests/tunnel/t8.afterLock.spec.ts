import { expect, test } from "@playwright/test";

import { openInNewTab } from "../../helpers/navigation/openInNewTab.ts";
import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededAnswer } from "../../helpers/tunnel/seededAnswer.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";
import { startTunnelGame } from "../../steps/tunnel/startTunnelGame.ts";

test.describe("Le Tunnel", () => {
	test("T8 : après le verrouillage : défilé des stats suivi par la TV, récapitulatif public et son image, questions hors compétition sans toucher au classement officiel, puis clôture : code coupé, récapitulatif toujours ouvert", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "recap");
		const [cinema, espace] = await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(host, {
			name: "Soirée T8",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: ["Camille", "Bruno"] },
				{ name: "Les Bleus", color: "blue", members: ["Dana"] },
			],
		});
		await openTunnelMenu(host);
		await openTunnelGame(host, "Soirée T8");
		const tv = await openPlayerScreen(
			browser,
			`/tunnel/play/${game.code}`,
			"tv",
		);
		await startTunnelGame(host);

		await test.step("Les Rouges encaissent 1 point, puis la partie se termine et se verrouille", async () => {
			await chooseTheme(host, cinema.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 1" })
				.click();
			await host.getByRole("button", { name: "Terminer la partie" }).click();
			await confirmDialog(host, "Terminer");
			await host
				.getByRole("button", { name: "Verrouiller le résultat" })
				.click();
			await confirmDialog(host, "Verrouiller", "Verrouiller le résultat ?");
			await expect(
				host.getByRole("heading", { name: "Résultat verrouillé" }),
			).toBeVisible();
		});

		await test.step("Le défilé des stats : la TV suit la tablette, survit à un rechargement, et revient à la victoire à la fin", async () => {
			await host
				.getByRole("button", { name: "Montrer les stats à la TV" })
				.click();
			await expect(
				tv.getByRole("heading", { name: "Classement final" }),
			).toBeVisible();
			const next = host.getByRole("button", { name: "Suivant" });
			await next.click();
			await expect(
				tv.getByRole("heading", { name: "Qui a pris quoi ?" }),
			).toBeVisible();
			await expect(tv.getByRole("img", { name: "Les Rouges 1" })).toBeVisible();
			await tv.reload();
			await expect(
				tv.getByRole("heading", { name: "Qui a pris quoi ?" }),
			).toBeVisible();
			await next.click();
			await expect(
				tv.getByRole("heading", { name: "La course aux points" }),
			).toBeVisible();
			await host.getByRole("button", { name: "Terminer les stats" }).click();
			await expect(tv.getByText("Victoire", { exact: true })).toBeVisible();
		});

		const recapPath =
			(await host
				.getByRole("link", { name: "Ouvrir le récapitulatif" })
				.getAttribute("href")) ?? "";
		const guest = await openPlayerScreen(browser, recapPath, "phone");

		await test.step("Le récapitulatif, ouvert sans compte : victoire, classement, membres en initiales, questions validées avec leur réponse", async () => {
			await expect(guest.getByText("Victoire de Les Rouges")).toBeVisible();
			await expect(
				guest.getByRole("listitem").filter({ hasText: "Les Rouges" }).first(),
			).toContainText("1");
			await expect(guest.getByText("C., B.")).toBeVisible();
			await expect(guest.getByText("Camille")).toHaveCount(0);
			await expect(
				guest.getByText("Question 1 · Facile · 1 pt pour Les Rouges"),
			).toBeVisible();
			await expect(guest.getByText(seededAnswer(cinema.name, 1))).toBeVisible();
			await expect(guest.getByText("Aucune question validée.")).toBeVisible();
		});

		await test.step("Les stats se revoient dans le récapitulatif, écran par écran", async () => {
			await expect(
				guest.getByRole("heading", { name: "Qui a pris quoi ?" }),
			).toBeVisible();
			await guest.getByRole("button", { name: "Suivant" }).click();
			await expect(
				guest.getByRole("heading", { name: "La course aux points" }),
			).toBeVisible();
		});

		await test.step("« Télécharger en image » : un PNG de tout le bilan", async () => {
			const download = guest.waitForEvent("download");
			await guest.getByRole("button", { name: "Télécharger en image" }).click();
			expect((await download).suggestedFilename()).toMatch(/\.png$/);
		});

		await test.step("Hors compétition : la TV l'annonce, plus d'ajustement, et les points joués ne changent pas le classement officiel", async () => {
			await host
				.getByRole("button", { name: "Finir les questions pour le plaisir" })
				.click();
			await confirmDialog(
				host,
				"Jouer hors compétition",
				"Finir les questions pour le plaisir ?",
			);
			await expect(
				tv.getByText("Hors compétition · pour le plaisir"),
			).toBeVisible();
			await expect(host.getByLabel("Motif")).toHaveCount(0);
			await chooseTheme(host, espace.name);
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
			await host
				.getByRole("button", { name: "S’arrêter et encaisser 1" })
				.click();
			await host.getByRole("button", { name: "Terminer la partie" }).click();
			await confirmDialog(host, "Terminer");
			await expect(
				host.getByRole("heading", { name: "Hors compétition terminé" }),
			).toBeVisible();
			await guest.reload();
			await expect(
				guest.getByRole("listitem").filter({ hasText: "Les Bleus" }).first(),
			).toContainText("0");
		});

		await test.step("Clôturer : le code ne mène plus nulle part, la TV le dit, et le récapitulatif reste ouvert", async () => {
			await host.getByRole("button", { name: "Clôturer la partie" }).click();
			await confirmDialog(host, "Clôturer", "Clôturer la partie ?");
			await expect(
				host.getByRole("heading", { name: "Partie clôturée" }),
			).toBeVisible();
			await expect(
				tv.getByText(/aucune partie ne correspond à ce code/),
			).toBeVisible();
			await guest.reload();
			await expect(guest.getByText("Victoire de Les Rouges")).toBeVisible();
			const latecomer = await openInNewTab(guest, `/tunnel/play/${game.code}`);
			await expect(
				latecomer.getByText(/aucune partie ne correspond à ce code/),
			).toBeVisible();
		});

		await test.step("« Mes parties » garde le lien du récapitulatif de la partie clôturée", async () => {
			await host.getByRole("link", { name: "Retour à mes parties" }).click();
			await expect(
				host.getByRole("link", { name: "Ouvrir le récapitulatif" }),
			).toHaveAttribute("href", recapPath);
		});
	});
});
