import type { TmdbSearchResultDto } from "./tmdbSearchResultDto.type.ts";

export type TmdbSearchResultListDto = {
	// Dans l'ordre de TMDB
	results: TmdbSearchResultDto[];
	// Une page suivante existe sur TMDB
	hasMore: boolean;
};
