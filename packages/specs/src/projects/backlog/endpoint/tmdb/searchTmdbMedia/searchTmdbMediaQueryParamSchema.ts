import { z } from "zod";

import { queryParamPageSchema } from "../../../../../specUtils/schemaValidator/number/queryParamPageSchema.ts";
import { requiredStringSchema } from "../../../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";

export const searchTmdbMediaQueryParamSchema = z.object({
	query: requiredStringSchema("Query", SqlColumnMaxLengthEnum.VARCHAR_255),
	page: queryParamPageSchema("Page"),
});
