import { expect, test } from "@playwright/test";

import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { chooseTheme } from "../../helpers/tunnel/chooseTheme.ts";
import { confirmDialog } from "../../helpers/tunnel/confirmDialog.ts";
import { expectTurnOf } from "../../helpers/tunnel/expectTurnOf.ts";
import { judgeAnswer } from "../../helpers/tunnel/judgeAnswer.ts";
import { moveOn } from "../../helpers/tunnel/moveOn.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededStatement } from "../../helpers/tunnel/seededStatement.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { showQuestion } from "../../helpers/tunnel/showQuestion.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelGame } from "../../steps/tunnel/openTunnelGame.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";
import { startTunnelGame } from "../../steps/tunnel/startTunnelGame.ts";

test.describe("Le Tunnel", () => {
	test("T5 : les contrôles du présentateur en cours de partie : intention annulée, chrono, question annulée et remplaçante, retrait, tour passé, équipe en pause, pause de la partie, scènes de la TV, infos et annulation", async ({
		page: host,
		browser,
	}) => {
		await createConnectedAccount(host, "controle");
		const [cinema, espace] = await seedTunnelBank(host, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(host, {
			name: "Soirée T5",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: [] },
				{ name: "Les Bleus", color: "blue", members: [] },
				{ name: "Les Verts", color: "green", members: [] },
			],
			timerEnabled: true,
			// Une question par thème reste en réserve, pour remplacer une question annulée
			questionsPerTheme: 3,
		});
		await openTunnelMenu(host);
		await openTunnelGame(host, "Soirée T5");
		const tv = await openPlayerScreen(
			browser,
			`/tunnel/play/${game.code}`,
			"tv",
		);
		await startTunnelGame(host);
		await expectTurnOf(host, "Les Rouges");

		await test.step("Un second toucher pendant la seconde d'intention l'annule : la question reste cachée", async () => {
			await chooseTheme(host, cinema.name);
			const show = host.getByRole("button", { name: "Afficher la question" });
			await show.click();
			await show.click();
			await expect(show).toBeVisible();
			await expect(host.getByRole("button", { name: /^Juste/ })).toHaveCount(0);
		});

		await test.step("Le chrono se met en pause, reprend, et se prolonge de 15 puis 30 secondes", async () => {
			await showQuestion(host);
			const timer = host.getByRole("group", { name: "Chrono" });
			await timer.getByRole("button", { name: "Pause" }).click();
			await expect(
				timer.getByRole("button", { name: "Reprendre" }),
			).toBeVisible();
			await timer.getByRole("button", { name: "Reprendre" }).click();
			await expect(timer.getByRole("button", { name: "Pause" })).toBeVisible();
			await timer.getByRole("button", { name: "15 s" }).click();
			await timer.getByRole("button", { name: "30 s" }).click();
			await expect(timer.getByRole("button", { name: "30 s" })).toBeEnabled();
		});

		await test.step("Annuler la question : la TV le reflète, une remplaçante de la réserve est proposée, et se joue", async () => {
			await host.getByRole("button", { name: "Annuler la question" }).click();
			await expect(tv.getByText("Annuler la question ?")).toBeVisible();
			await confirmDialog(host, "Annuler la question", "Annuler la question ?");
			await expect(
				tv.getByText(
					"Ou se retirer, sans rien encaisser : aucune bonne réponse pendant ce tour",
				),
			).toBeVisible();
			await host.getByRole("button", { name: "Jouer la question" }).click();
			await showQuestion(host);
			await judgeAnswer(host, "Juste");
		});

		await test.step("Une question réussie puis annulée laisse le choix : se retirer et encaisser ; le tour passe aux Bleus", async () => {
			await host.getByRole("button", { name: "Continuer" }).click();
			await showQuestion(host);
			await host.getByRole("button", { name: "Annuler la question" }).click();
			await confirmDialog(host, "Annuler la question");
			await host
				.getByRole("button", { name: /^Se retirer et encaisser \d/ })
				.click();
			await moveOn(host);
			await expectTurnOf(host, "Les Bleus");
		});

		await test.step("Les Bleus passent leur tour, puis l'annulation le leur rend", async () => {
			await host.getByRole("button", { name: "Passer le tour" }).click();
			await confirmDialog(host, "Passer le tour");
			await expectTurnOf(host, "Les Verts");
			await host
				.getByRole("button", { name: "Annuler le passage du tour" })
				.click();
			await expectTurnOf(host, "Les Bleus");
			await host.getByRole("button", { name: "Passer le tour" }).click();
			await confirmDialog(host, "Passer le tour");
			await expectTurnOf(host, "Les Verts");
		});

		await test.step("Les Rouges en pause sont sautés : après les Verts, c'est aux Bleus ; puis ils sont réactivés", async () => {
			await host.getByText("Équipes en pause").click();
			await host
				.getByRole("button", { name: "Mettre Les Rouges en pause" })
				.click();
			await confirmDialog(
				host,
				"Mettre en pause",
				"Mettre Les Rouges en pause ?",
			);
			await host.getByRole("button", { name: "Passer le tour" }).click();
			await confirmDialog(host, "Passer le tour");
			await expectTurnOf(host, "Les Bleus");
			await host.getByRole("button", { name: "Réactiver Les Rouges" }).click();
			await confirmDialog(host, "Réactiver", "Réactiver Les Rouges ?");
			await expect(
				host.getByRole("button", { name: "Mettre Les Rouges en pause" }),
			).toBeVisible();
		});

		await test.step("La partie en pause : la console et la TV l'affichent, puis elle reprend", async () => {
			await host.getByRole("button", { name: "Pause", exact: true }).click();
			await expect(
				host.getByRole("heading", { name: "Partie en pause" }),
			).toBeVisible();
			await expect(tv.getByText(/pause/i).first()).toBeVisible();
			await host.getByRole("button", { name: "Reprendre la partie" }).click();
			await expectTurnOf(host, "Les Bleus");
		});

		await test.step("Le présentateur montre les règles puis le classement à la TV, et revient au plateau", async () => {
			const scenes = host.getByRole("group", {
				name: "Scène affichée à la TV",
			});
			await scenes.getByRole("button", { name: "Règles" }).click();
			await expect(
				tv.getByRole("heading", { name: "Les règles du Tunnel" }),
			).toBeVisible();
			await scenes.getByRole("button", { name: "Classement" }).click();
			await expect(
				tv.getByRole("heading", { name: "Classement" }),
			).toBeVisible();
			await scenes.getByRole("button", { name: "Plateau" }).click();
			await expectTurnOf(host, "Les Bleus");
		});

		await test.step("Les règles montrées pendant une question : « Revenir au jeu » la rend à la TV", async () => {
			await chooseTheme(host, espace.name);
			await showQuestion(host);
			const statement = tv.getByText(seededStatement(espace.name, 1));
			await expect(statement).toBeVisible();
			await host.getByRole("button", { name: "Règles" }).click();
			await expect(statement).toHaveCount(0);
			await host.getByRole("button", { name: "Revenir au jeu" }).click();
			await expect(statement).toBeVisible();
		});

		await test.step("Le panneau d'infos : tour, écrans connectés, aucune tentative de triche", async () => {
			await host
				.getByRole("button", { name: "Informations sur la partie" })
				.click();
			const info = host.locator("dl > div");
			await expect(info.filter({ hasText: "Écrans connectés" })).toContainText(
				"1",
			);
			await expect(
				info.filter({ hasText: "Tentatives de triche" }),
			).toContainText("0");
			await expect(info.filter({ hasText: "Thèmes terminés" })).toContainText(
				"0",
			);
		});
	});
});
