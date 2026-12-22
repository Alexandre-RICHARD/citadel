import { removeById } from "@citadel/common/src/universal/array/removeById";
import { replaceById } from "@citadel/common/src/universal/array/replaceById";
import type { ThemeDto } from "@citadel/specs/src/projects/tunnel/dto/theme/themeDto.type";
import type { CreateThemeBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeBodyDto.type";
import type { CreateTheme } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { createTemporaryId } from "../../../../common/api/mutation/createTemporaryId";
import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { updateCachedThemes } from "../cache/updateCachedThemes";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = { temporaryId: number };

export function useCreateTheme() {
	return useOptimisticMutation<CreateTheme, CreateThemeBodyDto, Rollback>({
		mutationKey: tunnelQueryKeys.mutation("createTheme"),
		actionLabel: "créer le thème",
		buildRequest: (body) => ({
			url: `${ApiPrefixEnum.TUNNEL}/themes`,
			method: HttpMethodEnum.POST,
			protected: true,
			body,
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.themeList()],
		applyOptimistic: (queryClient, { name, icon, color }) => {
			const temporaryTheme: ThemeDto = {
				id: createTemporaryId(),
				name,
				icon,
				color,
				isPublic: false,
				questionCountByDifficulty: [0, 0, 0, 0],
				usedQuestionCount: 0,
			};
			updateCachedThemes(queryClient, (themes) => [...themes, temporaryTheme]);
			return { temporaryId: temporaryTheme.id };
		},
		revertOptimistic: (queryClient, _body, { temporaryId }) =>
			updateCachedThemes(queryClient, (themes) =>
				removeById(themes, temporaryId),
			),
		applyServerResponse: (queryClient, createdTheme, _body, { temporaryId }) =>
			updateCachedThemes(queryClient, (themes) =>
				replaceById(themes, temporaryId, () => createdTheme),
			),
		errorReasons: tunnelErrorReasons,
		fieldLabels: tunnelFieldLabels,
	});
}
