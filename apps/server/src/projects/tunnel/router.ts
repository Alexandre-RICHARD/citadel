import { importQuestionsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodySchema.ts";
import { createQuestionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionBodySchema.ts";
import { createQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionPathParamSchema.ts";
import { deleteQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/deleteQuestion/deleteQuestionPathParamSchema.ts";
import { getThemeQuestionsPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/getThemeQuestions/getThemeQuestionsPathParamSchema.ts";
import { updateQuestionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionBodySchema.ts";
import { updateQuestionPathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/updateQuestion/updateQuestionPathParamSchema.ts";
import { createThemeBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeBodySchema.ts";
import { deleteThemePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/deleteTheme/deleteThemePathParamSchema.ts";
import { updateThemeBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemeBodySchema.ts";
import { updateThemePathParamSchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/updateTheme/updateThemePathParamSchema.ts";
import type { TunnelEndpointRegistry } from "@citadel/specs/src/projects/tunnel/tunnelEndpointRegistry.type.ts";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum.ts";
import { Router as ExpressRouter } from "express";

import { createTypedExpressRouter } from "../../common/routing/createTypedExpressRouter.ts";
import { requestValidator } from "../../middleware/requestValidator.ts";
import { importController } from "./controller/importController.ts";
import { questionController } from "./controller/questionController.ts";
import { themeController } from "./controller/themeController.ts";

const expressRouter = ExpressRouter();

const typedRouter =
	createTypedExpressRouter<TunnelEndpointRegistry>(expressRouter);

// ==== THEMES ====
typedRouter.GET(`${ApiPrefixEnum.TUNNEL}/themes`, themeController.getAll);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/themes`,
	themeController.create,
	requestValidator({ body: createThemeBodySchema }),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/themes/:id`,
	themeController.update,
	requestValidator({
		params: updateThemePathParamSchema,
		body: updateThemeBodySchema,
	}),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/themes/:id`,
	themeController.delete,
	requestValidator({ params: deleteThemePathParamSchema }),
);

// ==== QUESTIONS ====
typedRouter.GET(
	`${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
	questionController.getThemeQuestions,
	requestValidator({ params: getThemeQuestionsPathParamSchema }),
);

typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`,
	questionController.create,
	requestValidator({
		params: createQuestionPathParamSchema,
		body: createQuestionBodySchema,
	}),
);

typedRouter.PUT(
	`${ApiPrefixEnum.TUNNEL}/questions/:id`,
	questionController.update,
	requestValidator({
		params: updateQuestionPathParamSchema,
		body: updateQuestionBodySchema,
	}),
);

typedRouter.DELETE(
	`${ApiPrefixEnum.TUNNEL}/questions/:id`,
	questionController.delete,
	requestValidator({ params: deleteQuestionPathParamSchema }),
);

// ==== IMPORTS ====
typedRouter.POST(
	`${ApiPrefixEnum.TUNNEL}/imports`,
	importController.importQuestions,
	requestValidator({ body: importQuestionsBodySchema }),
);

export const tunnelRouter = expressRouter;
