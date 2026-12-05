import { getUniqueValues } from "@citadel/common/src/universal/array/getUniqueValues.ts";
import { BacklogErrorCodeEnum } from "@citadel/specs/src/projects/backlog/error/backlogErrorCode.enum.ts";

import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { GamePreviewBean } from "../bean/gamePreviewBean.type.ts";
import type { GetGameImagesBean } from "../bean/getGameImagesBean.type.ts";
import type { GetGamePreviewBean } from "../bean/getGamePreviewBean.type.ts";
import type { SearchIgdbGamesBean } from "../bean/searchIgdbGamesBean.type.ts";
import type { SearchResultPageBean } from "../bean/searchResultPageBean.type.ts";
import { buildGamePreview } from "../helper/buildGamePreview.ts";
import { loadStoredGameBean } from "../helper/loadStoredGameBean.ts";
import { igdbGateway } from "../igdb/igdbGateway.ts";
import { fromPlatformEntityToPlatformBean } from "../mapper/beanEntity/fromPlatformEntityToPlatformBean.ts";
import { fromIgdbGameDataToGameImportBean } from "../mapper/igdbBean/fromIgdbGameDataToGameImportBean.ts";
import { fromIgdbGameImagesToImageIds } from "../mapper/igdbBean/fromIgdbGameImagesToImageIds.ts";
import { fromIgdbSearchHitToSearchResultBean } from "../mapper/igdbBean/fromIgdbSearchHitToSearchResultBean.ts";
import { getSubPlatformsQuery } from "../query/platform/getSubPlatformsQuery.ts";
import { getStoredVersionsQuery } from "../query/version/getStoredVersionsQuery.ts";

function igdbGameNotFound(igdbId: number): NotFoundError {
	return new NotFoundError(
		BacklogErrorCodeEnum.IGDB_GAME_NOT_FOUND,
		`No IGDB game with id : ${igdbId}`,
	);
}

class IgdbService {
	// Un résultat déjà en base est signalé : il mène à l'ajout au backlog, pas à la modale d'ajout
	async searchGames(
		userId: number,
		{ query, page }: SearchIgdbGamesBean,
	): Promise<SearchResultPageBean> {
		const { hits, hasMore } = await igdbGateway.searchGames(query, page);
		const results = hits.map(fromIgdbSearchHitToSearchResultBean);
		const storedVersions = new Map(
			(
				await getStoredVersionsQuery(
					userId,
					results.map(({ igdbId }) => igdbId),
				)
			).map((row) => [row.id, row]),
		);
		return {
			results: results.map((result) => {
				const stored = storedVersions.get(result.igdbId);
				return {
					...result,
					storedGameId: stored?.gameId ?? null,
					isInBacklog: Boolean(stored?.isInBacklog),
				};
			}),
			hasMore,
		};
	}

	/**
	 * Le jeu en base est celui de la première fiche de l'arbre qui y est déjà : la fiche demandée, son original, puis
	 * ses versions. Un jeu dont IGDB a changé l'original (FF7) se retrouve ainsi quand même
	 */
	async getGamePreview(
		userId: number,
		{ igdbId }: GetGamePreviewBean,
	): Promise<GamePreviewBean> {
		const data = await igdbGateway.fetchGameData(igdbId);
		if (data === null) throw igdbGameNotFound(igdbId);

		const gameImport = fromIgdbGameDataToGameImportBean(data);
		const treeIds = [
			igdbId,
			gameImport.game.id,
			...gameImport.versions.map(({ id }) => id),
		];
		const dlcIds = gameImport.dlcs.map(({ id }) => id);
		const [storedVersions, subPlatforms] = await Promise.all([
			getStoredVersionsQuery(userId, getUniqueValues([...treeIds, ...dlcIds])),
			getSubPlatformsQuery(),
		]);
		const storedGameId =
			treeIds
				.map((id) => storedVersions.find((row) => row.id === id)?.gameId)
				.find((gameId) => gameId !== undefined) ?? null;

		return buildGamePreview({
			gameImport,
			storedGame:
				storedGameId === null
					? null
					: await loadStoredGameBean(userId, storedGameId),
			dlcGameIds: new Map(
				storedVersions
					.filter(({ id }) => dlcIds.includes(id))
					.map(({ id, gameId }) => [id, gameId]),
			),
			subPlatforms: subPlatforms.map(fromPlatformEntityToPlatformBean),
		});
	}

	async getGameImages({ igdbId }: GetGameImagesBean): Promise<string[]> {
		const images = await igdbGateway.fetchGameImages(igdbId);
		if (images === null) throw igdbGameNotFound(igdbId);
		return fromIgdbGameImagesToImageIds(images);
	}
}

export const igdbService = new IgdbService();
