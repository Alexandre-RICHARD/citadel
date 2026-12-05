import type { IgdbSearchResultListDto } from "@citadel/specs/src/projects/backlog/dto/igdb/igdbSearchResultListDto.type.ts";

import type { SearchResultPageBean } from "../../../bean/searchResultPageBean.type.ts";

export function fromSearchResultBeanListToIgdbSearchResultListDto(
	page: SearchResultPageBean,
): IgdbSearchResultListDto {
	return {
		results: page.results.map((result) => ({
			igdbId: result.igdbId,
			name: result.name,
			frenchName: result.frenchName,
			matchedName: result.matchedName,
			releaseYear: result.releaseYear,
			coverImageId: result.coverImageId,
			platformNames: result.platformNames,
			storedGameId: result.storedGameId,
			isInBacklog: result.isInBacklog,
		})),
		hasMore: page.hasMore,
	};
}
