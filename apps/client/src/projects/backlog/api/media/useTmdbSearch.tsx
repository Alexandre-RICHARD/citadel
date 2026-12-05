import type { SearchTmdbMedia } from "@citadel/specs/src/projects/backlog/endpoint/tmdb/searchTmdbMedia/searchTmdbMediaEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

import type { ApiError } from "../../../../common/api/error/ApiError";
import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { backlogQueryKeys } from "../backlogQueryKeys";
import { fromTmdbSearchResultDtoToTmdbHitFm } from "../model/media/fromTmdbSearchResultDtoToTmdbHitFm";
import type { TmdbHitFm } from "../model/media/tmdbHitFm.type";

type TmdbSearch = {
	results: TmdbHitFm[];
	isSearching: boolean;
	isLoadingMore: boolean;
	error: ApiError | null;
	hasMore: boolean;
	loadMore: () => void;
};

/**
 * Recherche TMDB de la barre du haut, films et séries ensemble, déjà temporisée par l'appelant ; rien sans saisie. Les
 * résultats précédents restent affichés pendant la recherche suivante ; « Voir plus » ajoute la page suivante à la suite
 */
export function useTmdbSearch(query: string): TmdbSearch {
	const trimmedQuery = query.trim();
	const search = useInfiniteQuery({
		queryKey: backlogQueryKeys.tmdbSearch(trimmedQuery),
		queryFn: async ({ pageParam, signal }) =>
			(
				await fetchHandler<SearchTmdbMedia>(
					{
						url: `${ApiPrefixEnum.BACKLOG}/tmdb/search`,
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
	return {
		results:
			trimmedQuery === ""
				? []
				: (search.data?.pages ?? [])
						.flatMap((page) => page?.results ?? [])
						.map(fromTmdbSearchResultDtoToTmdbHitFm),
		isSearching: search.isFetching && !search.isFetchingNextPage,
		isLoadingMore: search.isFetchingNextPage,
		error: search.error as ApiError | null,
		hasMore: trimmedQuery !== "" && search.hasNextPage,
		loadMore: () => {
			if (!search.isFetchingNextPage) void search.fetchNextPage();
		},
	};
}
