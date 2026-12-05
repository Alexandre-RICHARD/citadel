import type { SearchResultBean } from "./searchResultBean.type.ts";

// Une page de la recherche IGDB
export type SearchResultPageBean = {
	results: SearchResultBean[];
	hasMore: boolean;
};
