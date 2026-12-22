import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { runInTransaction } from "../../../common/database/runInTransaction.ts";
import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { ImportQuestionsBean } from "../bean/importQuestionsBean.type.ts";
import { createQuestionsQuery } from "../query/question/createQuestionsQuery.ts";
import { getVisibleThemeIdsQuery } from "../query/theme/getVisibleThemeIdsQuery.ts";

class ImportService {
	/**
	 * Tout ou rien : un seul thème inconnu, ou privé à un autre compte, refuse l'import entier. L'identifiant d'un thème
	 * se choisit dans le fichier : c'est ici, et non dans le front, que se vérifie le droit d'y ranger des questions.
	 * Les questions importées appartiennent à celui qui importe ; aucun contrôle de doublon
	 */
	async importQuestions(
		userId: number,
		importQuestionsBean: ImportQuestionsBean,
	): Promise<number> {
		const visibleThemeIds = new Set(
			await getVisibleThemeIdsQuery(userId, importQuestionsBean.themeIds),
		);
		const refusedThemeIds = importQuestionsBean.themeIds.filter(
			(themeId) => !visibleThemeIds.has(themeId),
		);
		if (refusedThemeIds.length > 0)
			throw new NotFoundError(
				TunnelErrorCodeEnum.THEME_NOT_FOUND,
				`No theme with id : ${refusedThemeIds.join(", ")}`,
			);

		const questionIds = await runInTransaction(
			"Failed to import questions",
			(transaction) =>
				createQuestionsQuery(
					userId,
					importQuestionsBean.questions,
					transaction,
				),
		);
		return questionIds.length;
	}
}

export const importService = new ImportService();
