import type { GameSummaryDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSummaryDto.type.ts";
import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules.ts";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits.ts";
import { SqlColumnMaxLengthEnum } from "@citadel/specs/src/specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";

import { runInTransaction } from "../../../common/database/runInTransaction.ts";
import { ConflictError } from "../../../error/ConflictError.ts";
import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { GameSettingsBean } from "../bean/game/gameSettingsBean.type.ts";
import { drawThemeQuestions } from "../draw/drawThemeQuestions.ts";
import { gameBroadcaster } from "../live/gameBroadcaster.ts";
import { runExclusivePerGame } from "../live/runExclusivePerGame.ts";
import { getGameEventsQuery } from "../query/event/getGameEventsQuery.ts";
import { insertGameEventQuery } from "../query/event/insertGameEventQuery.ts";
import { clearDrawQuery } from "../query/game/clearDrawQuery.ts";
import { createGameQuery } from "../query/game/createGameQuery.ts";
import { deleteGameQuery } from "../query/game/deleteGameQuery.ts";
import { getDrawableQuestionsQuery } from "../query/game/getDrawableQuestionsQuery.ts";
import { getGameSummariesQuery } from "../query/game/getGameSummariesQuery.ts";
import { getGameThemesQuery } from "../query/game/getGameThemesQuery.ts";
import { insertGameQuestionsQuery } from "../query/game/insertGameQuestionsQuery.ts";
import { markGameDrawnQuery } from "../query/game/markGameDrawnQuery.ts";
import { refreshGameThemeCopiesQuery } from "../query/game/refreshGameThemeCopiesQuery.ts";
import { replaceGameThemesQuery } from "../query/game/replaceGameThemesQuery.ts";
import { updateGameSettingsQuery } from "../query/game/updateGameSettingsQuery.ts";
import { updateGameStatusQuery } from "../query/game/updateGameStatusQuery.ts";
import { getGameTeamMembersQuery } from "../query/team/getGameTeamMembersQuery.ts";
import { getGameTeamsQuery } from "../query/team/getGameTeamsQuery.ts";
import { insertTeamQuery } from "../query/team/insertTeamQuery.ts";
import { replaceTeamMembersQuery } from "../query/team/replaceTeamMembersQuery.ts";
import { getVisibleThemeIdsQuery } from "../query/theme/getVisibleThemeIdsQuery.ts";
import { generateGameSecrets } from "./game/generateGameSecrets.ts";
import { presentGame } from "./game/presentGame.ts";
import { REPLACEMENT_TRANSACTION } from "./game/replacementTransaction.ts";
import { requireDraftGame } from "./game/requireDraftGame.ts";
import { requireOwnedGame } from "./game/requireOwnedGame.ts";

// Un code tiré deux fois de suite parmi 850 milliards : n'arrive jamais, mais ne doit pas boucler
const MAX_CODE_ATTEMPTS = 5;

const GAME_NAME_MAX_LENGTH = SqlColumnMaxLengthEnum.VARCHAR_100;

class GameService {
	async getMyGames(userId: number): Promise<GameSummaryDto[]> {
		const rows = await getGameSummariesQuery(userId);
		return rows.map((row) => ({
			id: row.id,
			name: row.name,
			code: row.code,
			status: row.status,
			recapToken:
				row.status === GameStatusEnum.LOCKED ||
				row.status === GameStatusEnum.CLOSED
					? row.recapToken
					: null,
			isTest: Boolean(row.isTest),
			themeCount: Number(row.themeCount),
			teamCount: Number(row.teamCount),
			createdAt: row.createdAt.toISOString(),
			startedAt: row.startedAt?.toISOString() ?? null,
		}));
	}

	async createGame(userId: number, name: string): Promise<GameSummaryDto> {
		for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt += 1) {
			const { code, recapToken } = generateGameSecrets();
			// eslint-disable-next-line no-await-in-loop -- un nouveau code n'est tiré que si le précédent est pris
			const created = await createGameQuery(userId, name, code, recapToken);
			if (created === "codeTaken") continue;

			// eslint-disable-next-line no-await-in-loop -- la boucle s'arrête ici
			const game = await requireOwnedGame(userId, created.id);
			return {
				id: game.id,
				name: game.name,
				code: game.code,
				status: game.status,
				recapToken: null,
				isTest: game.settings.isTest,
				themeCount: 0,
				teamCount: 0,
				createdAt: game.createdAt.toISOString(),
				startedAt: null,
			};
		}
		throw new Error("Could not draw a free game code");
	}

	/**
	 * Une nouvelle partie en brouillon, copiée d'une autre : nom, options, thèmes et équipes, sans tirage ni journal.
	 * Un thème supprimé de la banque, ou devenu privé à un autre compte, n'est pas repris
	 */
	async duplicateGame(userId: number, gameId: number): Promise<GameSummaryDto> {
		const source = await requireOwnedGame(userId, gameId);
		const [themes, teams, members] = await Promise.all([
			getGameThemesQuery(gameId),
			getGameTeamsQuery(gameId),
			getGameTeamMembersQuery(gameId),
		]);
		const sourceThemeIds = themes.flatMap(({ sourceThemeId }) =>
			sourceThemeId === null ? [] : [sourceThemeId],
		);
		const visibleThemeIds = new Set(
			await getVisibleThemeIdsQuery(userId, sourceThemeIds),
		);
		const name = `${source.name} (copie)`.slice(0, GAME_NAME_MAX_LENGTH);

		const created = await this.createGame(userId, name);
		await runInTransaction("Failed to duplicate game", async (transaction) => {
			await updateGameSettingsQuery(
				created.id,
				{ ...source.settings, name },
				transaction,
			);
			await replaceGameThemesQuery(
				created.id,
				sourceThemeIds.filter((id) => visibleThemeIds.has(id)),
				transaction,
			);
			for (const team of teams) {
				const teamMembers = members
					.filter(({ teamId }) => teamId === team.id)
					.map((member) => member.name);
				// eslint-disable-next-line no-await-in-loop -- une transaction n'a qu'une connexion : les équipes passent une à une
				const teamId = await insertTeamQuery(
					created.id,
					{ name: team.name, color: team.color, members: teamMembers },
					team.playOrder,
					transaction,
				);
				// eslint-disable-next-line no-await-in-loop -- même transaction, même connexion
				await replaceTeamMembersQuery(teamId, teamMembers, transaction);
			}
		});
		return {
			...created,
			themeCount: visibleThemeIds.size,
			teamCount: teams.length,
		};
	}

	async getHostGame(userId: number, gameId: number): Promise<HostGameDto> {
		await requireOwnedGame(userId, gameId);
		return presentGame(gameId);
	}

	// Changer le nombre de questions par thème ou l'exclusion des questions utilisées oblige à refaire le tirage
	async updateSettings(
		userId: number,
		gameId: number,
		settings: GameSettingsBean,
	): Promise<HostGameDto> {
		const game = await requireDraftGame(userId, gameId);
		const changesDraw =
			settings.maxQuestionsPerTheme !== game.settings.maxQuestionsPerTheme ||
			settings.excludeUsedQuestions !== game.settings.excludeUsedQuestions;

		await runInTransaction(
			"Failed to update game settings",
			async (transaction) => {
				await updateGameSettingsQuery(gameId, settings, transaction);
				if (changesDraw) await clearDrawQuery(gameId, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	async deleteGame(userId: number, gameId: number): Promise<void> {
		const wasDeleted = await deleteGameQuery(userId, gameId);
		if (!wasDeleted)
			throw new NotFoundError(
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				`No game with id : ${gameId}`,
			);
		gameBroadcaster.closeGame(gameId);
	}

	// Un thème de la banque doit être visible du compte : le sien ou un public. Changer les thèmes efface le tirage
	async setThemes(
		userId: number,
		gameId: number,
		themeIds: number[],
	): Promise<HostGameDto> {
		await requireDraftGame(userId, gameId);
		const visibleThemeIds = new Set(
			await getVisibleThemeIdsQuery(userId, themeIds),
		);
		const refusedThemeIds = themeIds.filter((id) => !visibleThemeIds.has(id));
		if (refusedThemeIds.length > 0)
			throw new NotFoundError(
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${refusedThemeIds.join(", ")}`,
			);

		await runInTransaction(
			"Failed to set game themes",
			async (transaction) => {
				await replaceGameThemesQuery(gameId, themeIds, transaction);
				await clearDrawQuery(gameId, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	/**
	 * Tire les questions de chaque thème dans la banque du présentateur et les copie dans la partie, en effaçant le
	 * tirage précédent. Relançable tant que la partie est en brouillon
	 */
	async draw(userId: number, gameId: number): Promise<HostGameDto> {
		const game = await requireDraftGame(userId, gameId);
		const themes = await getGameThemesQuery(gameId);
		if (themes.length === 0)
			throw new ConflictError(
				TunnelErrorCodeEnum.NO_THEME_SELECTED,
				`Game ${gameId} has no theme to draw from`,
			);

		await runInTransaction(
			"Failed to draw questions",
			async (transaction) => {
				await refreshGameThemeCopiesQuery(gameId, transaction);
				await clearDrawQuery(gameId, transaction);

				for (const theme of themes) {
					const drawable =
						theme.sourceThemeId === null
							? []
							: // eslint-disable-next-line no-await-in-loop -- une transaction n'a qu'une connexion : les thèmes passent un à un
								await getDrawableQuestionsQuery(
									userId,
									gameId,
									theme.sourceThemeId,
									game.settings.excludeUsedQuestions,
									transaction,
								);
					if (drawable.length === 0)
						throw new ConflictError(
							TunnelErrorCodeEnum.NO_QUESTION_TO_DRAW,
							`Theme « ${theme.name} » has no question to draw`,
						);

					const { drawnIds, reserveIds } = drawThemeQuestions(
						drawable,
						game.settings.maxQuestionsPerTheme,
					);
					const positionById = new Map(
						drawnIds.map((id, index) => [id, index + 1]),
					);
					// eslint-disable-next-line no-await-in-loop -- même transaction, même connexion
					await insertGameQuestionsQuery(
						[...drawnIds, ...reserveIds].map((id) => {
							const question = drawable.find(
								(candidate) => candidate.id === id,
							);
							if (question === undefined)
								throw new Error(`Lost question ${id}`);
							const rule = difficultyRules[question.difficulty];
							return {
								gameThemeId: theme.id,
								sourceQuestionId: question.id,
								position: positionById.get(id) ?? null,
								difficulty: question.difficulty,
								points: rule.points,
								timerSeconds: rule.timerSeconds,
								statement: question.statement,
								answer: question.answer,
								explanation: question.explanation,
								hostNote: question.hostNote,
							};
						}),
						transaction,
					);
				}
				await markGameDrawnQuery(gameId, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	// Le lancement demande un tirage et au moins deux équipes ; la première de l'ordre de passage choisit un thème
	async start(userId: number, gameId: number): Promise<HostGameDto> {
		const game = await requireDraftGame(userId, gameId);
		const teams = await getGameTeamsQuery(gameId);
		if (game.drawnAt === null || teams.length < gameLimits.minTeams)
			throw new ConflictError(
				TunnelErrorCodeEnum.GAME_NOT_READY,
				`Game ${gameId} needs a draw and at least ${gameLimits.minTeams} teams`,
			);

		// La TV passe au plateau, même si elle montrait les règles pendant la préparation : la scène se rejoue
		// depuis le journal, le lancement y laisse donc sa trace. Dans la file de la partie, comme toute écriture au
		// journal
		await runExclusivePerGame(gameId, async () => {
			const events = await getGameEventsQuery(gameId);
			const nextSeq = Math.max(0, ...events.map(({ seq }) => seq)) + 1;
			await runInTransaction("Failed to start game", async (transaction) => {
				await updateGameStatusQuery(
					gameId,
					GameStatusEnum.RUNNING,
					transaction,
				);
				await insertGameEventQuery(
					gameId,
					nextSeq,
					{
						type: GameEventTypeEnum.SCENE_CHANGED,
						payload: { scene: SceneEnum.BOARD },
					},
					new Date(),
					transaction,
				);
			});
		});
		return presentGame(gameId);
	}
}

export const gameService = new GameService();
