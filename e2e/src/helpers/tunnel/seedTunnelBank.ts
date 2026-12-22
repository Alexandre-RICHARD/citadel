import { expect, type Page } from "@playwright/test";

import { ApiPathEnum } from "../api/apiPath.enum.ts";
import { callApi } from "../api/callApi.ts";
import { seededAnswer } from "./seededAnswer.ts";
import { seededStatement } from "./seededStatement.ts";
import type { SeededTheme } from "./seededTheme.type.ts";

type ThemeSeed = { name: string; icon: string; color: string };

const DIFFICULTIES = [1, 2, 3, 4];

/**
 * Crée par l'API, avec la session de `page`, des thèmes privés et une question par niveau dans chacun (facile,
 * intermédiaire, difficile, extrême : 1, 2, 3 et 5 points), comme si l'utilisateur les avait saisis : le scénario ne
 * teste pas la banque. Un plateau tiré de ces thèmes est donc connu d'avance, les questions allant de la plus facile à
 * la plus dure. Renvoie les thèmes créés, dans l'ordre donné
 */
export async function seedTunnelBank(
	page: Page,
	themes: ThemeSeed[],
): Promise<SeededTheme[]> {
	const seeded: SeededTheme[] = [];
	for (const theme of themes) {
		// eslint-disable-next-line no-await-in-loop -- les thèmes se créent un par un, dans l'ordre donné
		const created = await callApi(page, {
			method: "POST",
			path: ApiPathEnum.TUNNEL_THEMES,
			body: theme,
		});
		expect(created.status, `création du thème ${theme.name}`).toBe(201);
		seeded.push({ id: (created.data as { id: number }).id, name: theme.name });
	}

	const imported = await callApi(page, {
		method: "POST",
		path: ApiPathEnum.TUNNEL_IMPORTS,
		body: {
			format: "le-tunnel",
			version: 1,
			themes: seeded.map(({ id, name }) => ({
				theme_id: id,
				questions: DIFFICULTIES.map((difficulty) => ({
					difficulty,
					statement: seededStatement(name, difficulty),
					answer: seededAnswer(name, difficulty),
					...(difficulty === 1 && {
						explanation: `Une **explication** pour ${name}.`,
					}),
				})),
			})),
		},
	});
	expect(imported.status, "import des questions").toBe(201);
	return seeded;
}
