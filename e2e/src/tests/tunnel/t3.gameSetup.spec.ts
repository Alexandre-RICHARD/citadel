import { expect, test } from "@playwright/test";

import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

test.describe("Le Tunnel", () => {
	test("T3 : préparer une partie à l'écran, suivie en direct par la TV : thèmes, tirage, équipes et ordre, répartition au hasard, palier, règles, présentation des équipes ; puis la dupliquer et supprimer l'originale", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "prepare");
		await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
			{ name: "Sport", icon: "⚽", color: "green" },
		]);
		await openTunnelMenu(host);

		await test.step("Créer la partie : invitation, et ce qui manque avant de lancer", async () => {
			await host.getByRole("link", { name: /Mes parties/ }).click();
			await host.getByLabel("Nom de la nouvelle partie").fill("Soirée T3");
			await host.getByRole("button", { name: "Créer la partie" }).click();
			await expect(
				host.getByRole("heading", { name: "Inviter les joueurs" }),
			).toBeVisible();
			await expect(
				host.getByText(
					"Avant de lancer : faire le tirage, créer au moins 2 équipes.",
				),
			).toBeVisible();
			await expect(
				host.getByRole("button", { name: "Lancer la partie" }),
			).toBeDisabled();
		});

		const playPath = await host
			.getByRole("link", { name: "Ouvrir l’écran joueurs" })
			.getAttribute("href");
		const tv = await openPlayerScreen(browser, playPath ?? "", "tv");

		await test.step("La TV ouvre le lien de l'invitation : le présentateur voit un écran connecté", async () => {
			await expect(tv.getByText("Rejoindre avec le code")).toBeVisible();
			await expect(tv.getByText("Soirée T3")).toBeVisible();
			await expect(host.getByText("1 écran joueurs connecté")).toBeVisible();
		});

		await test.step("Choisir trois thèmes, monter Sport, retirer Espace : le plateau suit l'ordre choisi", async () => {
			for (const name of ["Cinéma", "Espace", "Sport"])
				// eslint-disable-next-line no-await-in-loop -- les thèmes s'ajoutent un par un, dans l'ordre du plateau
				await host
					.getByRole("button", { name: new RegExp(`^.*${name}\\s*4$`) })
					.click();
			await host.getByRole("button", { name: "Monter Sport" }).click();
			await host.getByRole("button", { name: "Retirer Espace" }).click();
			await expect(
				host.getByRole("button", { name: "Retirer Espace" }),
			).toHaveCount(0);
			await expect(
				host.getByRole("button", { name: "Descendre Cinéma" }),
			).toBeVisible();
		});

		await test.step("Tirer les questions, puis refaire le tirage après confirmation", async () => {
			await host.getByRole("button", { name: "Tirer les questions" }).click();
			await host.getByRole("button", { name: "Refaire le tirage" }).click();
			await confirmDialog(host, "Refaire le tirage", "Refaire le tirage ?");
			await expect(
				host.getByText("Avant de lancer : créer au moins 2 équipes."),
			).toBeVisible();
		});

		await test.step("Créer deux équipes, ajouter un membre, et faire passer les Bleus en premier : la TV suit", async () => {
			for (const name of ["Les Rouges", "Les Bleus"]) {
				// eslint-disable-next-line no-await-in-loop -- les équipes se créent dans l'ordre de passage
				await host.getByLabel("Nom de la nouvelle équipe").fill(name);
				// eslint-disable-next-line no-await-in-loop -- idem
				await host.getByRole("button", { name: "Ajouter l’équipe" }).click();
				// eslint-disable-next-line no-await-in-loop -- idem
				await expect(
					host.getByRole("textbox", { name: `Ajouter un membre à ${name}` }),
				).toBeVisible();
			}
			await host
				.getByRole("textbox", { name: "Ajouter un membre à Les Rouges" })
				.fill("Camille");
			await host.keyboard.press("Enter");
			await expect(
				host.getByRole("button", { name: "Retirer Camille" }),
			).toBeVisible();
			await host
				.getByRole("button", { name: "Faire passer Les Bleus plus tôt" })
				.click();
			await expect(tv.getByText("Camille")).toBeVisible();
			await expect(tv.getByText("Les Bleus")).toBeVisible();
			const order = tv.getByText(/^Les (Rouges|Bleus)$/);
			await expect(order.first()).toHaveText("Les Bleus");
			await expect(
				host.getByText(
					"Tout est prêt. Une fois lancée, la partie ne se configure plus.",
				),
			).toBeVisible();
		});

		await test.step("Répartir quatre joueurs au hasard en deux équipes : remplacer les équipes en place se confirme", async () => {
			await host.getByText("Répartir des joueurs au hasard").click();
			await host
				.getByLabel("Joueurs, un par ligne")
				.fill("Alice\nBob\n\nChloé\nDavid");
			await host.getByLabel("Nombre d’équipes").selectOption("2");
			await host.getByRole("button", { name: "Répartir", exact: true }).click();
			await confirmDialog(host, "Remplacer", "Remplacer les équipes ?");
			await expect(
				host.getByRole("textbox", { name: "Ajouter un membre à Équipe 2" }),
			).toBeVisible();
			await expect(
				host.getByRole("button", { name: /^Retirer (Alice|Bob|Chloé|David)$/ }),
			).toHaveCount(4);
			await expect(tv.getByText("Équipe 1")).toBeVisible();
		});

		await test.step("Le premier palier à 50 % : la cible se recalcule (2 thèmes de 11 points, 2 équipes)", async () => {
			const tier = host.getByLabel("Premier palier, en %");
			await tier.fill("50");
			await tier.blur();
			await expect(
				host.getByText(
					"Cible : 6 points (22 points possibles × 50 % ÷ 2 équipes, arrondi au-dessus).",
				),
			).toBeVisible();
		});

		await test.step("Afficher les règles à la TV, puis revenir à la préparation", async () => {
			await host.getByRole("button", { name: "Afficher les règles" }).click();
			await expect(
				tv.getByRole("heading", { name: "Les règles du Tunnel" }),
			).toBeVisible();
			await host
				.getByRole("button", { name: "Afficher la préparation" })
				.click();
			await expect(tv.getByText("Ordre de passage")).toBeVisible();
		});

		await test.step("Présenter les équipes une par une, puis réunies ; un téléphone qui se connecte n'interrompt rien, une TV rechargée reprend", async () => {
			const tvTitle = tv.getByRole("heading", { level: 1 });
			await host.getByRole("button", { name: "Présenter les équipes" }).click();
			await expect(tvTitle).toHaveText("Équipe 1");
			await expect(tv.getByText(/^(Alice|Bob|Chloé|David)$/)).toHaveCount(2);
			await host.getByRole("button", { name: "Suivante" }).click();
			await expect(tvTitle).toHaveText("Équipe 2");
			const phone = await openPlayerScreen(browser, playPath ?? "", "phone");
			await expect(host.getByText("2 écrans joueurs connectés")).toBeVisible();
			await expect(tvTitle).toHaveText("Équipe 2");
			await phone.context().close();
			await tv.reload();
			await expect(tvTitle).toHaveText("Équipe 2");
			await host.getByRole("button", { name: "Suivante" }).click();
			await expect(tvTitle).toHaveText("Que le meilleur gagne !");
			await expect(
				host.getByRole("button", { name: "Suivante" }),
			).toBeDisabled();
			await host
				.getByRole("button", { name: "Terminer la présentation" })
				.click();
			await expect(tv.getByText("Ordre de passage")).toBeVisible();
		});

		await test.step("Dupliquer la partie : la copie garde thèmes et équipes, sans tirage", async () => {
			await host.getByRole("link", { name: "Retour à mes parties" }).click();
			await host
				.getByRole("button", { name: "Dupliquer la partie Soirée T3" })
				.click();
			await expect(host.getByText("Soirée T3 (copie)").first()).toBeVisible();
			await expect(
				host.getByRole("textbox", { name: "Ajouter un membre à Équipe 2" }),
			).toBeVisible();
			await expect(
				host.getByRole("button", { name: "Retirer Sport" }),
			).toBeVisible();
			await expect(
				host.getByText("Avant de lancer : faire le tirage."),
			).toBeVisible();
		});

		await test.step("Supprimer l'originale : la TV qui la montrait ne trouve plus de partie à ce code", async () => {
			await host.getByRole("link", { name: "Retour à mes parties" }).click();
			await host
				.getByRole("button", {
					name: "Supprimer la partie Soirée T3",
					exact: true,
				})
				.click();
			await confirmDialog(host, "Supprimer", "Supprimer la partie Soirée T3 ?");
			await expect(
				host.getByRole("link", { name: "Soirée T3", exact: true }),
			).toHaveCount(0);
			await expect(
				tv.getByText(/aucune partie ne correspond à ce code/),
			).toBeVisible();
		});
	});
});
