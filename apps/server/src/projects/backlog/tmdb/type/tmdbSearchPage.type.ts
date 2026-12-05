import type { TmdbSearchHit } from "./tmdbSearchHit.type.ts";

// Une page de la recherche TMDB, et s'il en reste une après
export type TmdbSearchPage = {
	hits: TmdbSearchHit[];
	hasMore: boolean;
};
