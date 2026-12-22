import type { ImportQuestions } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { protectedRequestHandler } from "../../../common/routing/protectedRequestHandler.ts";
import { fromImportQuestionsDtoToImportQuestionsBean } from "../mapper/dtoBean/import/fromImportQuestionsDtoToImportQuestionsBean.ts";
import { importService } from "../service/importService.ts";

export const importController = {
	importQuestions: protectedRequestHandler<ImportQuestions>(
		async (request, response, session) => {
			const importedQuestionCount = await importService.importQuestions(
				session.userId,
				fromImportQuestionsDtoToImportQuestionsBean(request.body),
			);

			return response
				.status(HttpStatutCodeSuccessEnum.CREATED)
				.json({ importedQuestionCount });
		},
	),
};
