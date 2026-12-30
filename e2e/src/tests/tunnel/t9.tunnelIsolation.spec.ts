/* eslint-disable no-await-in-loop -- les appels d'un même compte s'enchaînent : chaque refus se lit à son tour */
import { expect, test } from "@playwright/test";

import { ApiPathEnum } from "../../helpers/api/apiPath.enum.ts";
import { callApi } from "../../helpers/api/callApi.ts";
import { openOtherBrowser } from "../../helpers/browser/openOtherBrowser.ts";
import { openInNewTab } from "../../helpers/navigation/openInNewTab.ts";
import { openPlayerScreen } from "../../helpers/navigation/openPlayerScreen.ts";
import { openProjectFromHomepage } from "../../helpers/navigation/openProjectFromHomepage.ts";
import { openSite } from "../../helpers/navigation/openSite.ts";
import { prepareTunnelGame } from "../../helpers/tunnel/prepareTunnelGame.ts";
import { seededAnswer } from "../../helpers/tunnel/seededAnswer.ts";
import { seededStatement } from "../../helpers/tunnel/seededStatement.ts";
import { seedTunnelBank } from "../../helpers/tunnel/seedTunnelBank.ts";
import { createConnectedAccount } from "../../steps/createConnectedAccount.ts";
import { openTunnelMenu } from "../../steps/tunnel/openTunnelMenu.ts";

type HostGame = { teams: { id: number }[]; themes: { id: number }[] };

test.describe("Le Tunnel", () => {
	test("T9 : isolation : la banque et les parties d'un compte sont introuvables (404) pour un autre, les pages du présentateur exigent un compte, et l'écran joueurs ne reçoit jamais une question pas encore jouée", async ({
		page: owner,
		browser,
	}) => {
		await createConnectedAccount(owner, "sam");
		const [cinema, espace] = await seedTunnelBank(owner, [
			{ name: "Cinéma", icon: "🎬", color: "pink" },
			{ name: "Espace", icon: "🚀", color: "indigo" },
		]);
		const game = await prepareTunnelGame(owner, {
			name: "La partie de Sam",
			themeIds: [cinema.id, espace.id],
			teams: [
				{ name: "Les Rouges", color: "red", members: [] },
				{ name: "Les Bleus", color: "blue", members: [] },
			],
		});
		const questions = await callApi(owner, {
			method: "GET",
			path: `${ApiPathEnum.TUNNEL_THEMES}/${cinema.id}/questions`,
		});
		const questionId = (questions.data as { id: number }[])[0]?.id;
		const hostGame = (
			await callApi(owner, {
				method: "GET",
				path: `${ApiPathEnum.TUNNEL_GAMES}/${game.id}`,
			})
		).data as HostGame;
		const teamId = hostGame.teams[0]?.id;
		const gameThemeId = hostGame.themes[0]?.id;

		const strangerBrowser = await openOtherBrowser(browser);
		const stranger = await strangerBrowser.newPage();
		await createConnectedAccount(stranger, "tina");

		await test.step("Tina ne voit ni les thèmes ni les parties de Sam", async () => {
			await openTunnelMenu(stranger);
			await stranger.getByRole("link", { name: /Thèmes et questions/ }).click();
			await expect(
				stranger.getByRole("link", { name: "Cinéma", exact: true }),
			).toHaveCount(0);
			await stranger.getByRole("link", { name: "Retour au menu" }).click();
			await stranger.getByRole("link", { name: /Mes parties/ }).click();
			await expect(
				stranger.getByRole("link", { name: "La partie de Sam" }),
			).toHaveCount(0);
		});

		await test.step("Les identifiants de Sam, tapés dans l'API par Tina : tous introuvables", async () => {
			const settings = {
				name: "Volée",
				timerEnabled: false,
				maxQuestionsPerTheme: 4,
				excludeUsedQuestions: false,
				isTest: false,
				firstTierPercent: 60,
			};
			const theme = { name: "Volé", icon: "🏴", color: "red" };
			const question = {
				difficulty: 1,
				statement: "Volée ?",
				answer: "Oui",
				explanation: null,
				hostNote: null,
			};
			const team = { name: "Intrus", color: "slate", members: [] };
			const gamePath = `${ApiPathEnum.TUNNEL_GAMES}/${game.id}`;
			const attempts = [
				{
					method: "PUT",
					path: `${ApiPathEnum.TUNNEL_THEMES}/${cinema.id}`,
					body: theme,
				},
				{
					method: "GET",
					path: `${ApiPathEnum.TUNNEL_THEMES}/${cinema.id}/questions`,
				},
				{
					method: "POST",
					path: `${ApiPathEnum.TUNNEL_THEMES}/${cinema.id}/questions`,
					body: question,
				},
				{
					method: "PUT",
					path: `/api/tunnel/questions/${questionId}`,
					body: question,
				},
				{ method: "DELETE", path: `/api/tunnel/questions/${questionId}` },
				{
					method: "POST",
					path: ApiPathEnum.TUNNEL_IMPORTS,
					body: {
						format: "le-tunnel",
						version: 1,
						themes: [{ theme_id: cinema.id, questions: [question] }],
					},
				},
				{ method: "GET", path: gamePath },
				{ method: "PUT", path: gamePath, body: settings },
				{
					method: "PUT",
					path: `${gamePath}/themes`,
					body: { themeIds: [cinema.id] },
				},
				{ method: "POST", path: `${gamePath}/draw` },
				{ method: "POST", path: `${gamePath}/teams`, body: team },
				{ method: "PUT", path: `/api/tunnel/teams/${teamId}`, body: team },
				{ method: "DELETE", path: `/api/tunnel/teams/${teamId}` },
				{ method: "POST", path: `${gamePath}/duplicate` },
				{ method: "POST", path: `${gamePath}/start` },
				{
					method: "POST",
					path: `${gamePath}/signal`,
					body: { type: "hover", gameThemeId },
				},
				{
					method: "POST",
					path: `${gamePath}/actions`,
					body: { lastSeq: 0, action: { type: "pass_turn" } },
				},
				{ method: "DELETE", path: gamePath },
				{ method: "DELETE", path: `${ApiPathEnum.TUNNEL_THEMES}/${cinema.id}` },
			] as const;
			for (const { method, path, ...rest } of attempts) {
				const answer = await callApi(stranger, {
					method,
					path,
					...("body" in rest && { body: rest.body }),
				});
				expect.soft(answer.status, `${method} ${path}`).toBe(404);
			}
		});

		await test.step("L'adresse de la partie de Sam, ouverte par Tina : la partie n'existe pas pour elle", async () => {
			const tab = await openInNewTab(stranger, `/tunnel/games/${game.id}`);
			await expect(tab.getByText(/n'existe/)).toBeVisible();
			await expect(tab.getByText("La partie de Sam")).toHaveCount(0);
		});

		await test.step("Sam retrouve tout intact", async () => {
			const answer = await callApi(owner, {
				method: "GET",
				path: `${ApiPathEnum.TUNNEL_GAMES}/${game.id}`,
			});
			expect(answer.status).toBe(200);
			expect((answer.data as HostGame).teams).toHaveLength(2);
		});

		await test.step("Un visiteur sans compte : le menu du Tunnel n'offre que de rejoindre, ses autres pages mènent à la connexion", async () => {
			const visitorBrowser = await openOtherBrowser(browser);
			const visitor = await visitorBrowser.newPage();
			await openSite(visitor);
			await openProjectFromHomepage(visitor, "Le Tunnel");
			await expect(
				visitor.getByRole("link", { name: /Rejoindre une partie/ }),
			).toBeVisible();
			await expect(
				visitor.getByRole("link", { name: /Mes parties/ }),
			).toHaveCount(0);
			const themes = await openInNewTab(visitor, "/tunnel/themes");
			await expect(themes).toHaveURL(/\/auth\/login\?redirect=/);
			const answer = await callApi(visitor, {
				method: "GET",
				path: ApiPathEnum.TUNNEL_THEMES,
			});
			expect(answer.status).toBe(401);
		});

		await test.step("L'écran joueurs, partie lancée : sa projection ne contient ni énoncé ni réponse d'une question pas encore jouée", async () => {
			await callApi(owner, {
				method: "POST",
				path: `${ApiPathEnum.TUNNEL_GAMES}/${game.id}/start`,
			});
			const tv = await openPlayerScreen(
				browser,
				`/tunnel/play/${game.code}`,
				"tv",
			);
			await expect(tv.getByText("choisit un thème")).toBeVisible();
			const projection = await callApi(tv, {
				method: "GET",
				path: `/api/tunnel/play/${game.code}`,
			});
			expect(projection.status).toBe(200);
			const text = JSON.stringify(projection.data);
			for (const themeName of [cinema.name, espace.name])
				for (const difficulty of [1, 2, 3, 4]) {
					expect
						.soft(text)
						.not.toContain(seededStatement(themeName, difficulty));
					expect.soft(text).not.toContain(seededAnswer(themeName, difficulty));
				}
		});
	});
});
