import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { findFreeColor } from "@citadel/specs/src/projects/tunnel/helper/game/findFreeColor.ts";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits.ts";

import { runInTransaction } from "../../../common/database/runInTransaction.ts";
import { ConflictError } from "../../../error/ConflictError.ts";
import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { TeamFieldsBean } from "../bean/game/teamFieldsBean.type.ts";
import type { GameTeamRow } from "../dbType/game/gameTeamRow.type.ts";
import { distributePlayers } from "../draw/distributePlayers.ts";
import { deleteGameTeamsQuery } from "../query/team/deleteGameTeamsQuery.ts";
import { deleteTeamQuery } from "../query/team/deleteTeamQuery.ts";
import { getGameTeamsQuery } from "../query/team/getGameTeamsQuery.ts";
import { getTeamGameIdQuery } from "../query/team/getTeamGameIdQuery.ts";
import { insertTeamQuery } from "../query/team/insertTeamQuery.ts";
import { replaceTeamMembersQuery } from "../query/team/replaceTeamMembersQuery.ts";
import { setTeamPlayOrdersQuery } from "../query/team/setTeamPlayOrdersQuery.ts";
import { updateTeamQuery } from "../query/team/updateTeamQuery.ts";
import { presentGame } from "./game/presentGame.ts";
import { REPLACEMENT_TRANSACTION } from "./game/replacementTransaction.ts";
import { requireDraftGame } from "./game/requireDraftGame.ts";

// Comme la collation de la base : « équipe 1 » et « Equipe 1 » sont le même nom
function isSameName(left: string, right: string): boolean {
	return left.localeCompare(right, "fr", { sensitivity: "base" }) === 0;
}

// Nom et couleur uniques dans la partie ; vérifiés avant l'écriture pour dire lequel des deux est pris
function assertTeamIsDistinct(
	otherTeams: GameTeamRow[],
	team: TeamFieldsBean,
): void {
	if (otherTeams.some((other) => isSameName(other.name, team.name)))
		throw new ConflictError(
			TunnelErrorCodeEnum.TEAM_NAME_TAKEN,
			`A team is already named « ${team.name} »`,
		);
	if (otherTeams.some((other) => other.color === team.color))
		throw new ConflictError(
			TunnelErrorCodeEnum.TEAM_COLOR_TAKEN,
			`A team already has the color ${team.color}`,
		);
}

class TeamService {
	// Une nouvelle équipe passe en dernier
	async createTeam(
		userId: number,
		gameId: number,
		team: TeamFieldsBean,
	): Promise<HostGameDto> {
		await requireDraftGame(userId, gameId);
		const teams = await getGameTeamsQuery(gameId);
		if (teams.length >= gameLimits.maxTeams)
			throw new ConflictError(
				TunnelErrorCodeEnum.TEAM_LIMIT_REACHED,
				`A game has at most ${gameLimits.maxTeams} teams`,
			);
		assertTeamIsDistinct(teams, team);

		await runInTransaction(
			"Failed to create team",
			async (transaction) => {
				const teamId = await insertTeamQuery(
					gameId,
					team,
					teams.length + 1,
					transaction,
				);
				await replaceTeamMembersQuery(teamId, team.members, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	/**
	 * Remplace toutes les équipes par une répartition au hasard des joueurs. Chaque équipe reçoit un nom provisoire
	 * (« Équipe 1 ») et la prochaine couleur libre, modifiables ensuite. Relançable tant que la partie est en brouillon
	 */
	async randomizeTeams(
		userId: number,
		gameId: number,
		players: string[],
		teamCount: number,
	): Promise<HostGameDto> {
		await requireDraftGame(userId, gameId);
		const memberLists = distributePlayers(players, teamCount);

		await runInTransaction(
			"Failed to randomize teams",
			async (transaction) => {
				await deleteGameTeamsQuery(gameId, transaction);
				const takenColors: TeamFieldsBean["color"][] = [];
				for (const [index, members] of memberLists.entries()) {
					const color = findFreeColor(takenColors);
					if (color === null) throw new Error("No free team color left");
					takenColors.push(color);
					// eslint-disable-next-line no-await-in-loop -- une transaction n'a qu'une connexion : les équipes passent une à une
					const teamId = await insertTeamQuery(
						gameId,
						{ name: `Équipe ${index + 1}`, color, members },
						index + 1,
						transaction,
					);
					// eslint-disable-next-line no-await-in-loop -- même transaction, même connexion
					await replaceTeamMembersQuery(teamId, members, transaction);
				}
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	async updateTeam(
		userId: number,
		teamId: number,
		team: TeamFieldsBean,
	): Promise<HostGameDto> {
		const gameId = await this.requireTeamGameId(userId, teamId);
		await requireDraftGame(userId, gameId);
		const otherTeams = (await getGameTeamsQuery(gameId)).filter(
			({ id }) => id !== teamId,
		);
		assertTeamIsDistinct(otherTeams, team);

		await runInTransaction(
			"Failed to update team",
			async (transaction) => {
				await updateTeamQuery(teamId, team, transaction);
				await replaceTeamMembersQuery(teamId, team.members, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	// Les équipes suivantes remontent d'un rang : l'ordre de passage reste 1, 2, 3…
	async deleteTeam(userId: number, teamId: number): Promise<HostGameDto> {
		const gameId = await this.requireTeamGameId(userId, teamId);
		await requireDraftGame(userId, gameId);
		const remainingTeamIds = (await getGameTeamsQuery(gameId))
			.filter(({ id }) => id !== teamId)
			.map(({ id }) => id);

		await runInTransaction(
			"Failed to delete team",
			async (transaction) => {
				await deleteTeamQuery(teamId, transaction);
				await setTeamPlayOrdersQuery(gameId, remainingTeamIds, transaction);
			},
			REPLACEMENT_TRANSACTION,
		);
		return presentGame(gameId);
	}

	// teamIds : toutes les équipes de la partie, chacune une fois, dans leur nouvel ordre de passage
	async setTeamOrder(
		userId: number,
		gameId: number,
		teamIds: number[],
	): Promise<HostGameDto> {
		await requireDraftGame(userId, gameId);
		const currentIds = new Set(
			(await getGameTeamsQuery(gameId)).map(({ id }) => id),
		);
		if (
			teamIds.length !== currentIds.size ||
			teamIds.some((id) => !currentIds.has(id))
		)
			throw new ConflictError(
				TunnelErrorCodeEnum.TEAM_ORDER_MISMATCH,
				"The order should list every team of the game exactly once",
			);

		await runInTransaction("Failed to set team order", (transaction) =>
			setTeamPlayOrdersQuery(gameId, teamIds, transaction),
		);
		return presentGame(gameId);
	}

	private async requireTeamGameId(
		userId: number,
		teamId: number,
	): Promise<number> {
		const gameId = await getTeamGameIdQuery(userId, teamId);
		if (gameId === null)
			throw new NotFoundError(
				TunnelErrorCodeEnum.TEAM_NOT_FOUND,
				`No team with id : ${teamId}`,
			);
		return gameId;
	}
}

export const teamService = new TeamService();
