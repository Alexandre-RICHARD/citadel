import { z } from "zod";

import { boundedIntegerSchema } from "../../../../../specUtils/schemaValidator/number/boundedIntegerSchema.ts";
import { requiredStringSchema } from "../../../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { gameLimits } from "../../../helper/game/gameLimits.ts";

const MAX_PLAYERS = gameLimits.maxTeams * gameLimits.maxMembersPerTeam;

// Tous les joueurs et le nombre d'équipes : les équipes existantes sont remplacées par une répartition au hasard
export const randomizeTeamsBodySchema = z.object({
	players: z
		.array(requiredStringSchema("Player", SqlColumnMaxLengthEnum.VARCHAR_50), {
			message: "Players should be an array of names",
		})
		.min(1, { message: "Players should contain at least one name" })
		.max(MAX_PLAYERS, {
			message: `Players should contain at most ${MAX_PLAYERS} names`,
		}),
	teamCount: boundedIntegerSchema(
		"Team count",
		gameLimits.minTeams,
		gameLimits.maxTeams,
	),
});
