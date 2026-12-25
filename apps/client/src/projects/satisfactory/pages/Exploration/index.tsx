import { useLocalStorage } from "@citadel/common/src/react/hooks/useLocalStorage";
import { useMemo } from "react";

import { useGetCollectibles } from "../../api/useGetCollectibles/useGetCollectibles";
import { useGetPlayerPose } from "../../api/useGetPlayerPose/useGetPlayerPose";
import type { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { getNearestCollectibles } from "../../helper/exploration/getNearestCollectibles";
import { sanitizeHiddenCategories } from "../../helper/exploration/sanitizeHiddenCategories";
import { sanitizeIgnoredCollectibles } from "../../helper/exploration/sanitizeIgnoredCollectibles";
import { sanitizeRefreshDelays } from "../../helper/exploration/sanitizeRefreshDelays";
import type { Collectible } from "../../type/collectible.type";
import { CategoryCounts } from "./CategoryCounts";
import styles from "./exploration.module.scss";
import { EXPLORATION_LIMITS } from "./explorationLimits";
import { ExplorationView } from "./ExplorationView";
import { RefreshSettings } from "./RefreshSettings";

const IGNORED_STORAGE_KEY = "citadel:satisfactory:ignoredCollectibles";
const DELAYS_STORAGE_KEY = "citadel:satisfactory:explorationDelays";
const HIDDEN_CATEGORIES_STORAGE_KEY = "citadel:satisfactory:hiddenCategories";

export function Exploration() {
	const [delays, setDelays] = useLocalStorage(
		DELAYS_STORAGE_KEY,
		sanitizeRefreshDelays,
	);
	const { pose, isError, isPending } = useGetPlayerPose(delays.player);
	const [hiddenCategories, setHiddenCategories] = useLocalStorage(
		HIDDEN_CATEGORIES_STORAGE_KEY,
		sanitizeHiddenCategories,
	);
	const collectibles = useGetCollectibles(
		delays.collectibles,
		hiddenCategories,
	);
	const [ignored, setIgnored] = useLocalStorage(
		IGNORED_STORAGE_KEY,
		sanitizeIgnoredCollectibles,
	);
	const lastIgnored = ignored.at(-1);

	const { around, nearest } = useMemo(() => {
		if (!pose) return { around: [], nearest: [] };
		const search = {
			collectibles,
			ignoredIds: new Set(ignored.map(({ id }) => id)),
			from: pose.location,
		};
		return {
			around: getNearestCollectibles({
				...search,
				maxPerCategory: Number.POSITIVE_INFINITY,
			}),
			nearest: getNearestCollectibles({
				...search,
				maxPerCategory: EXPLORATION_LIMITS.maxPerCategory,
			}),
		};
	}, [collectibles, ignored, pose]);

	function ignore({ id, name }: Collectible): void {
		setIgnored([...ignored, { id, name }]);
	}

	function toggleCategory(category: CollectibleCategoryEnum): void {
		setHiddenCategories(
			hiddenCategories.includes(category)
				? hiddenCategories.filter((hidden) => hidden !== category)
				: [...hiddenCategories, category],
		);
	}

	return (
		<div className={styles.exploration}>
			<header className={styles.header}>
				<CategoryCounts
					collectibles={around}
					hiddenCategories={hiddenCategories}
					onToggle={toggleCategory}
				/>
				<div className={styles.actions}>
					{lastIgnored ? (
						<div className={styles.ignored}>
							<button
								type="button"
								onClick={() => {
									setIgnored(ignored.slice(0, -1));
								}}
							>
								Réafficher « {lastIgnored.name} »
							</button>
							<button
								type="button"
								onClick={() => {
									setIgnored([]);
								}}
							>
								Tout réafficher ({ignored.length})
							</button>
						</div>
					) : (
						<p className={styles.hint}>Cliquez sur un objet pour l’ignorer</p>
					)}
					<RefreshSettings
						delays={delays}
						onChange={setDelays}
					/>
				</div>
			</header>
			{isError ? (
				<p
					className={styles.connection}
					role="alert"
				>
					Le jeu ne répond pas : vérifiez que la partie est lancée, avec le
					serveur web de Ficsit Remote Monitoring. Nouvel essai automatique…
				</p>
			) : null}
			{pose ? (
				<ExplorationView
					playerPose={pose}
					refreshDelay={delays.player}
					collectibles={nearest}
					onIgnore={ignore}
				/>
			) : null}
			{!pose && !isError ? (
				<p className={styles.waiting}>
					{isPending ? "Connexion au jeu…" : "Aucun joueur dans la partie."}
				</p>
			) : null}
		</div>
	);
}
