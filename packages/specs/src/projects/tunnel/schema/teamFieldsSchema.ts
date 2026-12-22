import { z } from "zod";

import { requiredStringSchema } from "../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { gameLimits } from "../helper/game/gameLimits.ts";
import { tunnelColorSchema } from "./tunnelColorSchema.ts";

// Ce qui se saisit d'une équipe. Les membres sont envoyés en entier à chaque modification : un prénom n'a pas
// d'identité propre
export const teamFieldsSchema = z.object({
	name: requiredStringSchema("Name", SqlColumnMaxLengthEnum.VARCHAR_50),
	color: tunnelColorSchema("Color"),
	members: z
		.array(requiredStringSchema("Member", SqlColumnMaxLengthEnum.VARCHAR_50), {
			message: "Members should be an array of names",
		})
		.max(gameLimits.maxMembersPerTeam, {
			message: `Members should contain at most ${gameLimits.maxMembersPerTeam} names`,
		}),
});
