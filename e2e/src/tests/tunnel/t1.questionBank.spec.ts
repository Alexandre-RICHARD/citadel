import { expect, type Page, test } from "@playwright/test";

import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

/** La ligne d'une question dans la page d'un thème, par son énoncé */
function questionRow(page: Page, statement: string) {
	return page.getByRole("listitem").filter({ hasText: statement });
}

test.describe("Le Tunnel", () => {
	test("T1 : la banque de questions : un thème se crée, se renomme, reçoit des questions en série, se filtre, et sa suppression dit ce qui part avec", async ({
		page,
	}) => {
		await createConnectedAccount(page, "banque");
		await openTunnelMenu(page);

		await test.step("Créer un thème : l'emoji est contrôlé, puis le thème apparaît avec son identifiant", async () => {
			await page.getByRole("link", { name: /Thèmes et questions/ }).click();
			await page.getByRole("button", { name: "Créer un thème" }).click();
			await page.getByLabel("Nom").fill("Musique");
			await page.getByLabel("Emoji").fill("note");
			await expect(
				page.getByText("Un seul emoji, sans texte autour."),
			).toBeVisible();
			await expect(
				page.getByRole("button", { name: "Créer le thème" }),
			).toBeDisabled();
			await page.getByLabel("Emoji").fill("🎵");
			await page.getByLabel("Violet").check();
			await page.getByRole("button", { name: "Créer le thème" }).click();
			await expect(page.getByRole("link", { name: "Musique" })).toBeVisible();
			await expect(
				page.getByTitle("Identifiant du thème, pour l'import"),
			).toHaveText(/^id \d+$/);
		});

		await test.step("Le renommer sur place : « Musiques »", async () => {
			await page
				.getByRole("button", { name: "Modifier le thème Musique" })
				.click();
			await page.getByLabel("Nom").fill("Musiques");
			await page.getByRole("button", { name: "Enregistrer" }).click();
			await expect(page.getByRole("link", { name: "Musiques" })).toBeVisible();
		});

		await test.step("Saisie en série : le formulaire se vide après chaque question et garde le niveau ; Ctrl + Entrée enregistre, Échap ferme", async () => {
			await page.getByRole("link", { name: "Musiques" }).click();
			await expect(
				page.getByText(
					"Aucune question dans ce thème pour l’instant. En ajouter, ou les importer d’un coup.",
				),
			).toBeVisible();
			await page.getByRole("button", { name: "Ajouter des questions" }).click();
			await page
				.getByLabel("Énoncé")
				.fill("Qui a composé les Quatre Saisons ?");
			await page.getByLabel("Réponse").fill("Vivaldi");
			await page
				.getByLabel("Explication")
				.fill("Antonio **Vivaldi**, en 1725.");
			await page.getByRole("button", { name: "Ajouter et continuer" }).click();
			await expect(page.getByText("1 ajoutée à la suite")).toBeVisible();
			await expect(page.getByLabel("Énoncé")).toHaveValue("");
			await expect(page.getByLabel("Énoncé")).toBeFocused();
			await expect(page.getByRole("radio", { name: /Facile/ })).toBeChecked();

			await page.getByLabel("Énoncé").fill("Combien de cordes a un violon ?");
			await page.getByLabel("Réponse").fill("Quatre");
			// Le raccourci est ignoré tant que la question précédente part : le bouton le signale
			await expect(
				page.getByRole("button", { name: "Ajouter et continuer" }),
			).toBeEnabled();
			await page.keyboard.press("Control+Enter");
			await expect(page.getByText("2 ajoutées à la suite")).toBeVisible();

			await page.getByRole("radio", { name: /Difficile/ }).check();
			await page
				.getByLabel("Énoncé")
				.fill("Quel est le vrai prénom de Sting ?");
			await page.getByLabel("Réponse").fill("Gordon");
			await page
				.getByLabel("Note pour le présentateur")
				.fill("Gordon Sumner, accepter le nom seul");
			// Le raccourci est ignoré tant que la question précédente part : le bouton le signale
			await expect(
				page.getByRole("button", { name: "Ajouter et continuer" }),
			).toBeEnabled();
			await page.keyboard.press("Control+Enter");
			await expect(page.getByText("3 ajoutées à la suite")).toBeVisible();
			await page.keyboard.press("Escape");
			await expect(page.getByLabel("Énoncé")).toHaveCount(0);

			await expect(questionRow(page, "Quatre Saisons")).toContainText(
				"Vivaldi",
			);
			await expect(questionRow(page, "Sting")).toContainText(
				"Gordon Sumner, accepter le nom seul",
			);
		});

		await test.step("Filtrer par niveau : « Difficile » ne garde que la question sur Sting", async () => {
			const levels = page.getByRole("group", { name: "Filtrer par niveau" });
			await levels.getByRole("button", { name: "Difficile" }).click();
			await expect(questionRow(page, "Sting")).toBeVisible();
			await expect(questionRow(page, "Quatre Saisons")).toHaveCount(0);
			await levels.getByRole("button", { name: "Extrême" }).click();
			await expect(
				page.getByText("Aucune question ne correspond à ces filtres."),
			).toBeVisible();
			await levels.getByRole("button", { name: "Tous les niveaux" }).click();
		});

		await test.step("Une partie tire ces questions : elles passent « Déjà utilisées », et le filtre de statut les sépare", async () => {
			const themeId = Number(
				(
					await page
						.getByTitle("Identifiant du thème, pour l'import")
						.textContent()
				)?.replace(/\D/g, ""),
			);
			await prepareTunnelGame(page, {
				name: "Partie qui utilise",
				themeIds: [themeId],
				teams: [],
			});
			await page.reload();
			const usage = page.getByRole("group", { name: "Filtrer par statut" });
			await usage.getByRole("button", { name: "Déjà utilisées" }).click();
			await expect(questionRow(page, "Sting")).toContainText("Déjà utilisée");
			await usage.getByRole("button", { name: "Pas encore utilisées" }).click();
			await expect(
				page.getByText("Aucune question ne correspond à ces filtres."),
			).toBeVisible();
			await usage.getByRole("button", { name: "Toutes" }).click();
		});

		await test.step("Modifier une réponse, puis supprimer une question, sans confirmation", async () => {
			await questionRow(page, "violon")
				.getByRole("button", { name: "Modifier la question" })
				.click();
			await page.getByLabel("Réponse").fill("4 cordes");
			await page.getByRole("button", { name: "Enregistrer" }).click();
			await expect(questionRow(page, "violon")).toContainText("4 cordes");

			await questionRow(page, "violon")
				.getByRole("button", { name: "Supprimer la question" })
				.click();
			await expect(questionRow(page, "violon")).toHaveCount(0);
		});

		await test.step("Supprimer le thème : la confirmation annonce ses 2 questions, puis il disparaît", async () => {
			await page.getByRole("link", { name: "Retour aux thèmes" }).click();
			await page
				.getByRole("button", { name: "Supprimer le thème Musiques" })
				.click();
			await expect(
				page.getByText(
					"Ses 2 questions seront supprimées définitivement. Les parties déjà préparées gardent leurs questions.",
				),
			).toBeVisible();
			await confirmDialog(page, "Supprimer", "Supprimer le thème Musiques ?");
			await expect(page.getByRole("link", { name: "Musiques" })).toHaveCount(0);
		});
	});
});
