import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";

import type { openSignedInAgent } from "../auth/openSignedInAgent.ts";
import { buildUniqueWord } from "../buildUniqueWord.ts";
import { insertTunnelRows } from "./insertTunnelRows.ts";

type PrepareOptions = {
	// Les niveaux des questions du thème, créées dans la banque du compte
	difficulties?: DifficultyEnum[];
	teamCount?: number;
	// Les questions tirées par thème ; les autres forment la réserve
	maxQuestionsPerTheme?: number;
	draw?: boolean;
	start?: boolean;
};

type PreparedGame = {
	gameId: number;
	themeId: number;
	game: HostGameDto;
};

const TEAM_COLORS = Object.values(TunnelColorEnum);

/**
 * Prépare une partie par l'API, comme le ferait le présentateur : un thème privé et ses questions, la partie, le choix
 * du thème, puis selon les options le tirage, les équipes et le lancement. Renvoie la partie telle qu'il la voit
 */
export async function prepareTunnelGame(
	signedIn: Awaited<ReturnType<typeof openSignedInAgent>>,
	{
		difficulties = [1, 2, 3],
		teamCount = 2,
		maxQuestionsPerTheme,
		draw = true,
		start = false,
	}: PrepareOptions = {},
): Promise<PreparedGame> {
	const { agent, userId } = signedIn;
	const themeId = await insertTunnelRows.theme({
		userId,
		name: buildUniqueWord(),
	});
	await Promise.all(
		difficulties.map((difficulty, index) =>
			insertTunnelRows.question({
				userId,
				themeId,
				difficulty,
				statement: `Énoncé ${index + 1}`,
				answer: `Réponse ${index + 1}`,
			}),
		),
	);

	const created = await agent
		.post(`${ApiPrefixEnum.TUNNEL}/games`)
		.send({ name: "Nouvel an" });
	const gameId = (created.body as { id: number }).id;
	let game = (
		await agent
			.put(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/themes`)
			.send({ themeIds: [themeId] })
	).body as HostGameDto;

	if (maxQuestionsPerTheme !== undefined)
		game = (
			await agent
				.put(`${ApiPrefixEnum.TUNNEL}/games/${gameId}`)
				.send({ ...game.settings, name: game.name, maxQuestionsPerTheme })
		).body as HostGameDto;

	if (draw)
		game = (await agent.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/draw`))
			.body as HostGameDto;

	for (let index = 0; index < teamCount; index += 1) {
		// eslint-disable-next-line no-await-in-loop -- l'ordre de passage suit l'ordre de création
		const response = await agent
			.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/teams`)
			.send({
				name: `Équipe ${index + 1}`,
				color: TEAM_COLORS[index],
				members: [],
			});
		game = response.body as HostGameDto;
	}

	if (start)
		game = (await agent.post(`${ApiPrefixEnum.TUNNEL}/games/${gameId}/start`))
			.body as HostGameDto;

	return { gameId, themeId, game };
}
