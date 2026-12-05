import type { TmdbSearchResultBean } from "./tmdbSearchResultBean.type.ts";

// Une page de la recherche TMDB
export type TmdbSearchResultPageBean = {
	results: TmdbSearchResultBean[];
	hasMore: boolean;
};
