import type { TmdbSearchItem } from "./tmdbSearchItem.type.ts";

// Une page de la recherche multiple de TMDB (/search/multi)
export type TmdbSearchResponse = {
	results: TmdbSearchItem[] | null;
	page?: number;
	total_pages?: number;
};
