import type { CreateTeam } from "@citadel/specs/src/projects/tunnel/endpoint/games/createTeam/createTeamEndpoint.interface.ts";
import type { RandomizeTeams } from "@citadel/specs/src/projects/tunnel/endpoint/games/randomizeTeams/randomizeTeamsEndpoint.interface.ts";
import type { SetTeamOrder } from "@citadel/specs/src/projects/tunnel/endpoint/games/setTeamOrder/setTeamOrderEndpoint.interface.ts";
import type { DeleteTeam } from "@citadel/specs/src/projects/tunnel/endpoint/teams/deleteTeam/deleteTeamEndpoint.interface.ts";
import type { UpdateTeam } from "@citadel/specs/src/projects/tunnel/endpoint/teams/updateTeam/updateTeamEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { teamService } from "../service/teamService.ts";

export const teamController = {
	create: protectedRequestHandler<CreateTeam>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json(
					await teamService.createTeam(
						session.userId,
						request.params.id,
						request.body,
					),
				),
	),

	randomize: protectedRequestHandler<RandomizeTeams>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await teamService.randomizeTeams(
						session.userId,
						request.params.id,
						request.body.players,
						request.body.teamCount,
					),
				),
	),

	update: protectedRequestHandler<UpdateTeam>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await teamService.updateTeam(
						session.userId,
						request.params.id,
						request.body,
					),
				),
	),

	delete: protectedRequestHandler<DeleteTeam>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(await teamService.deleteTeam(session.userId, request.params.id)),
	),

	setOrder: protectedRequestHandler<SetTeamOrder>(
		async (request, response, session) =>
			response
				.status(HttpStatutCodeSuccessEnum.SUCCESS)
				.json(
					await teamService.setTeamOrder(
						session.userId,
						request.params.id,
						request.body.teamIds,
					),
				),
	),
};
