import type { IgdbSearchResultDto } from "./igdbSearchResultDto.type.ts";

export type IgdbSearchResultListDto = {
	// Dans l'ordre de pertinence d'IGDB
	results: IgdbSearchResultDto[];
	// Une page suivante peut encore donner des jeux
	hasMore: boolean;
};
