import type { TmdbSearchResultListDto } from "@citadel/specs/src/projects/backlog/dto/tmdb/tmdbSearchResultListDto.type.ts";

import type { TmdbSearchResultPageBean } from "../../../bean/tmdbSearchResultPageBean.type.ts";

export function fromTmdbSearchResultBeanListToTmdbSearchResultListDto(
	page: TmdbSearchResultPageBean,
): TmdbSearchResultListDto {
	return {
		results: page.results.map((result) => ({
			mediaType: result.mediaType,
			tmdbId: result.tmdbId,
			title: result.title,
			originalTitle: result.originalTitle,
			date: result.date,
			posterPath: result.posterPath,
			userMediaId: result.userMediaId,
		})),
		hasMore: page.hasMore,
	};
}
