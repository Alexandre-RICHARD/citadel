import { expect, type Page } from "@playwright/test";

import type { ApiCall } from "../api/apiCall.type.ts";
import { ApiPathEnum } from "../api/apiPath.enum.ts";
import { callApi } from "../api/callApi.ts";
import type { PreparedGame } from "./preparedGame.type.ts";

type TeamSeed = { name: string; color: string; members: string[] };

type GameSeed = {
	name: string;
	themeIds: number[];
	teams: TeamSeed[];
	// Le premier palier, en % : 119 (le plus haut) pour qu'aucun palier ne vienne couper un scénario qui n'en parle pas
	firstTierPercent?: number;
	timerEnabled?: boolean;
	// Questions tirées par thème : sous 4, les autres questions des thèmes semés restent en réserve (remplaçantes)
	questionsPerTheme?: number;
	isTest?: boolean;
};

/**
 * Prépare par l'API, avec la session de `page`, une partie prête à lancer : options, thèmes dans l'ordre du plateau,
 * tirage, puis les équipes dans l'ordre de passage. Pour les scénarios dont la préparation n'est pas le sujet (elle a
 * le sien). Renvoie l'identifiant et le code de la partie
 */
export async function prepareTunnelGame(
	page: Page,
	{
		name,
		themeIds,
		teams,
		firstTierPercent = 119,
		timerEnabled = false,
		questionsPerTheme = 10,
		isTest = false,
	}: GameSeed,
): Promise<PreparedGame> {
	const created = await callApi(page, {
		method: "POST",
		path: ApiPathEnum.TUNNEL_GAMES,
		body: { name },
	});
	expect(created.status, "création de la partie").toBe(201);
	const { id, code } = created.data as PreparedGame;
	const gamePath = `${ApiPathEnum.TUNNEL_GAMES}/${id}`;

	const steps: ApiCall[] = [
		{
			method: "PUT",
			path: gamePath,
			body: {
				name,
				timerEnabled,
				maxQuestionsPerTheme: questionsPerTheme,
				excludeUsedQuestions: false,
				isTest,
				firstTierPercent,
			},
		},
		{ method: "PUT", path: `${gamePath}/themes`, body: { themeIds } },
		{ method: "POST", path: `${gamePath}/draw` },
		...teams.map((team): ApiCall => ({
			method: "POST",
			path: `${gamePath}/teams`,
			body: team,
		})),
	];
	for (const step of steps) {
		// eslint-disable-next-line no-await-in-loop -- chaque étape de la préparation dépend de la précédente
		const answer = await callApi(page, step);
		expect(answer.status, `${step.method} ${step.path}`).toBeLessThan(300);
	}
	return { id, code };
}
