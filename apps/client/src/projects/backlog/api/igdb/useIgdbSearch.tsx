import type { SearchIgdbGames } from "@citadel/specs/src/projects/backlog/endpoint/igdb/searchIgdbGames/searchIgdbGamesEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

import type { ApiError } from "../../../../common/api/error/ApiError";
import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { backlogQueryKeys } from "../backlogQueryKeys";
import { fromIgdbSearchResultDtoToGameHitFm } from "../model/fromIgdbSearchResultDtoToGameHitFm";
import type { GameHitFm } from "../model/gameHitFm.type";

type IgdbSearch = {
	results: GameHitFm[];
	isSearching: boolean;
	isLoadingMore: boolean;
	error: ApiError | null;
	hasMore: boolean;
	loadMore: () => void;
};

/**
 * Recherche IGDB de la barre du haut, déjà temporisée par l'appelant ; rien sans saisie. Les résultats précédents
 * restent affichés pendant la recherche suivante ; « Voir plus » ajoute la page suivante à la suite
 */
export function useIgdbSearch(query: string): IgdbSearch {
	const trimmedQuery = query.trim();
	const search = useInfiniteQuery({
		queryKey: backlogQueryKeys.igdbSearch(trimmedQuery),
		queryFn: async ({ pageParam, signal }) =>
			(
				await fetchHandler<SearchIgdbGames>(
					{
						url: `${ApiPrefixEnum.BACKLOG}/igdb/search`,
						method: HttpMethodEnum.GET,
						protected: true,
						queryParams: { query: trimmedQuery, page: pageParam },
					},
					{ signal },
				)
			).data,
		initialPageParam: 1,
		getNextPageParam: (lastPage, _pages, lastPageParam) =>
			lastPage?.hasMore === true ? lastPageParam + 1 : undefined,
		enabled: trimmedQuery !== "",
		placeholderData: keepPreviousData,
	});
	// Une page relit les fiches des précédentes : un jeu peut changer de rang entre deux pages, il n'est gardé qu'une fois
	const hits = new Map(
		(search.data?.pages ?? [])
			.flatMap((page) => page?.results ?? [])
			.map(fromIgdbSearchResultDtoToGameHitFm)
			.map((hit) => [hit.id, hit]),
	);
	return {
		results: trimmedQuery === "" ? [] : [...hits.values()],
		isSearching: search.isFetching && !search.isFetchingNextPage,
		isLoadingMore: search.isFetchingNextPage,
		error: search.error as ApiError | null,
		hasMore: trimmedQuery !== "" && search.hasNextPage,
		loadMore: () => {
			if (!search.isFetchingNextPage) void search.fetchNextPage();
		},
	};
}
