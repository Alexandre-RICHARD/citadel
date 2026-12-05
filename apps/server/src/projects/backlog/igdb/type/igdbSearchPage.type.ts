import type { IgdbSearchHit } from "./igdbSearchHit.type.ts";

// Une page de la recherche IGDB, et s'il peut en rester une après
export type IgdbSearchPage = {
	hits: IgdbSearchHit[];
	hasMore: boolean;
};
