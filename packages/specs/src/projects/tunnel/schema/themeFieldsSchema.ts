import { z } from "zod";

import { requiredStringSchema } from "../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { themeIconSchema } from "./themeIconSchema.ts";
import { tunnelColorSchema } from "./tunnelColorSchema.ts";

// Ce qui se saisit d'un thème, à sa création comme à sa modification
export const themeFieldsSchema = z.object({
	name: requiredStringSchema("Name", SqlColumnMaxLengthEnum.VARCHAR_100),
	icon: themeIconSchema("Icon"),
	color: tunnelColorSchema("Color"),
});
