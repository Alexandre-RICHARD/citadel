import { fromTmdbSearchResponse } from "./mapper/fromTmdbSearchResponse.ts";
import { tmdbClient } from "./tmdbClient.ts";
import type { TmdbSearchPage } from "./type/tmdbSearchPage.type.ts";
import type { TmdbSearchResponse } from "./type/tmdbSearchResponse.type.ts";

// Films et séries ensemble, une page de TMDB (20 résultats au plus), sans contenu pour adultes
export async function searchTmdbMedia(
	query: string,
	page: number,
): Promise<TmdbSearchPage> {
	const response = await tmdbClient.get<TmdbSearchResponse>("/search/multi", {
		query,
		include_adult: "false",
		page: String(page),
	});
	return response === null
		? { hits: [], hasMore: false }
		: {
				hits: fromTmdbSearchResponse(response),
				hasMore: page < (response.total_pages ?? 0),
			};
}
