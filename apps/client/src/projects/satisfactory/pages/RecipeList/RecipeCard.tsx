import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";
import { Icon } from "@citadel/design-system/src/atoms/Icon";
import { IconTokenEnum } from "@citadel/design-system/src/atoms/Icon/iconToken.enum";

import { ITEM_NAMES } from "../../dictionaries/itemNames";
import { RECIPE_NAMES } from "../../dictionaries/recipeNames";
import { getRecipePower } from "../../helper/calculator/getRecipePower";
import type { Recipe } from "../../type/recipe.type";
import styles from "./recipeList.module.scss";
import { ResourceBox } from "./ResourceBox";

type Props = {
	recipe: Recipe;
	overclocking: number;
	isPerMinute: boolean;
};

export function RecipeCard({ recipe, overclocking, isPerMinute }: Props) {
	const { cycleDuration, requiredEnergy, requiredPower } = getRecipePower({
		recipe,
		overclocking,
	});

	return (
		<li className={styles.recipe}>
			<h2 className={styles.recipeTitle}>{RECIPE_NAMES[recipe.recipeName]}</h2>
			<div className={styles.recipeBody}>
				<ul className={styles.resources}>
					{recipe.itemsIn.map((resource) => (
						<ResourceBox
							key={resource.item.name}
							resource={resource}
							cycleDuration={cycleDuration}
							isPerMinute={isPerMinute}
						/>
					))}
				</ul>
				<span className={styles.arrow}>
					<Icon
						iconToken={IconTokenEnum.TriangleArrow}
						color="currentColor"
						size={14}
					/>
				</span>
				<ul className={styles.resources}>
					{recipe.itemsOut.map((resource) => (
						<ResourceBox
							key={resource.item.name}
							resource={resource}
							cycleDuration={cycleDuration}
							isPerMinute={isPerMinute}
						/>
					))}
				</ul>
				<dl className={styles.recipeInfo}>
					<div>
						<dt>Lieu de production :</dt>
						<dd>{ITEM_NAMES[recipe.craftBuildings.name]}</dd>
					</div>
					<div>
						<dt>Durée d’un cycle :</dt>
						<dd>{roundNumber(cycleDuration, 1)} s</dd>
					</div>
					<div>
						<dt>Puissance requise :</dt>
						<dd>{roundNumber(requiredPower, 2)} MW</dd>
						<span>par bâtiment</span>
					</div>
					<div>
						<dt>Énergie requise :</dt>
						<dd>{roundNumber(requiredEnergy, 2)} MJ</dd>
						<span>par cycle</span>
					</div>
				</dl>
			</div>
		</li>
	);
}
