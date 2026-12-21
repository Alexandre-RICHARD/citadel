import { CheckboxInput } from "@citadel/design-system/src/atoms/CheckboxInput";
import { RangeInput } from "@citadel/design-system/src/atoms/RangeInput";
import { TextInput } from "@citadel/design-system/src/atoms/TextInput";
import { useMemo, useState } from "react";

import { getFilteredRecipes } from "./getFilteredRecipes";
import { RecipeCard } from "./RecipeCard";
import styles from "./recipeList.module.scss";

export function RecipeList() {
	const [isPerMinute, setIsPerMinute] = useState(false);
	const [overclocking, setOverclocking] = useState(100);
	const [nameFilter, setNameFilter] = useState("");

	const recipes = useMemo(() => getFilteredRecipes(nameFilter), [nameFilter]);

	return (
		<div className={styles.recipeList}>
			<div className={styles.filters}>
				<CheckboxInput
					label="Quantités par minute"
					value={isPerMinute}
					onChange={setIsPerMinute}
				/>
				<RangeInput
					label="Surcadençage"
					value={overclocking}
					min={1}
					max={250}
					step={1}
					unit="%"
					onChange={setOverclocking}
				/>
				<TextInput
					label="Filtrer par nom"
					value={nameFilter}
					onChange={setNameFilter}
				/>
			</div>
			{recipes.length === 0 ? (
				<p>Aucune recette ne correspond à ce nom.</p>
			) : (
				<ul className={styles.recipes}>
					{recipes.map((recipe) => (
						<RecipeCard
							key={recipe.recipeName}
							recipe={recipe}
							overclocking={overclocking}
							isPerMinute={isPerMinute}
						/>
					))}
				</ul>
			)}
		</div>
	);
}
