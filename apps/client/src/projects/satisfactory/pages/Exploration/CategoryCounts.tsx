import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import type { Collectible } from "../../type/collectible.type";
import { COLLECTIBLE_CATEGORIES } from "./collectibleCategories";
import styles from "./exploration.module.scss";

type Props = {
	collectibles: Collectible[];
};

// Ce qu'il y a autour, catégorie par catégorie : une catégorie absente de la vue se voit à 0
export function CategoryCounts({ collectibles }: Props) {
	return (
		<ul className={styles.counts}>
			{Object.values(CollectibleCategoryEnum).map((category) => {
				const { label, icon } = COLLECTIBLE_CATEGORIES[category];
				const count = collectibles.filter(
					(collectible) => collectible.category === category,
				).length;
				return (
					<li
						key={category}
						title={label}
						data-empty={count === 0}
					>
						<img
							src={icon}
							alt={label}
						/>
						{count}
					</li>
				);
			})}
		</ul>
	);
}
