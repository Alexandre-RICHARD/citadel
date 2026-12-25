import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import type { Collectible } from "../../type/collectible.type";
import { COLLECTIBLE_CATEGORIES } from "./collectibleCategories";
import styles from "./exploration.module.scss";

type Props = {
	collectibles: Collectible[];
	hiddenCategories: CollectibleCategoryEnum[];
	onToggle: (category: CollectibleCategoryEnum) => void;
};

// Ce qu'il y a autour, catégorie par catégorie : une catégorie absente de la vue se voit à 0. Un clic la masque ou l'affiche
export function CategoryCounts({
	collectibles,
	hiddenCategories,
	onToggle,
}: Props) {
	return (
		<ul className={styles.counts}>
			{Object.values(CollectibleCategoryEnum).map((category) => {
				const { label, icon } = COLLECTIBLE_CATEGORIES[category];
				const isShown = !hiddenCategories.includes(category);
				const count = collectibles.filter(
					(collectible) => collectible.category === category,
				).length;
				return (
					<li key={category}>
						<button
							type="button"
							title={`${isShown ? "Masquer" : "Afficher"} : ${label}`}
							aria-pressed={isShown}
							data-empty={count === 0}
							onClick={() => {
								onToggle(category);
							}}
						>
							<img
								src={icon}
								alt={label}
							/>
							{isShown ? count : "–"}
						</button>
					</li>
				);
			})}
		</ul>
	);
}
