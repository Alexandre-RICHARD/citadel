import { getSortStringValue } from "@citadel/common/src/universal/string/getSortStringValue";
import { Selector } from "@citadel/design-system/src/organisms/Selector";

import { ITEM_NAMES } from "../../dictionaries/itemNames";
import { RECIPE_NAMES } from "../../dictionaries/recipeNames";
import { RECIPES } from "../../dictionaries/recipes";
import { GameItemsEnum } from "../../enums/gameItems.enum";
import type { RecipesEnum } from "../../enums/recipes.enum";
import type { SelectedFactoryLineData } from "../../type/selectedFactoryLineData.type";
import styles from "./calculator.module.scss";

// Le débit proposé dès qu'une recette est choisie
const DEFAULT_ITEM_PER_MINUTE = 10;

const RECIPES_IN_ARRAY = Object.values(RECIPES);

const CRAFTABLE_ITEMS = Object.values(GameItemsEnum)
	.filter((item) =>
		RECIPES_IN_ARRAY.some((recipe) =>
			recipe.itemsOut.some((itemOut) => itemOut.item.name === item),
		),
	)
	.sort((a, b) => getSortStringValue(ITEM_NAMES[a], ITEM_NAMES[b]));

type Props = {
	selection: SelectedFactoryLineData;
	onChange: (newSelection: SelectedFactoryLineData) => void;
};

export function RecipeSelector({ selection, onChange }: Props) {
	const { selectedItem, selectedRecipeName, itemPerMinute } = selection;

	const recipesForItem = RECIPES_IN_ARRAY.filter((recipe) =>
		recipe.itemsOut.some((itemOut) => itemOut.item.name === selectedItem),
	);

	return (
		<div className={styles.selectors}>
			<Selector<GameItemsEnum>
				id="satisfactory-calculator-resources-selector"
				position="bottom-right"
				label={
					selectedItem ? ITEM_NAMES[selectedItem] : "Choisissez la ressource"
				}
				selectedItem={selectedItem}
				items={CRAFTABLE_ITEMS.map((item) => ({
					label: ITEM_NAMES[item],
					search: ITEM_NAMES[item],
					value: item,
				}))}
				onSelect={(newItem) => {
					onChange(newItem ? { selectedItem: newItem } : {});
				}}
				search={{
					isHandlingCustomSearch: false,
					strictMode: false,
				}}
			/>
			{selectedItem ? (
				<Selector<RecipesEnum>
					id="satisfactory-calculator-recipe-selector"
					position="bottom-right"
					label={
						selectedRecipeName
							? RECIPE_NAMES[selectedRecipeName]
							: "Choisissez la recette"
					}
					selectedItem={selectedRecipeName}
					items={recipesForItem.map((recipe) => ({
						label: RECIPE_NAMES[recipe.recipeName],
						search: RECIPE_NAMES[recipe.recipeName],
						value: recipe.recipeName,
					}))}
					onSelect={(newRecipeName) => {
						onChange(
							newRecipeName
								? {
										selectedItem,
										selectedRecipeName: newRecipeName,
										itemPerMinute: itemPerMinute ?? DEFAULT_ITEM_PER_MINUTE,
									}
								: { selectedItem },
						);
					}}
				/>
			) : null}
			{selectedItem && selectedRecipeName ? (
				<label className={styles.itemPerMinute}>
					Par minute
					<input
						type="number"
						min={0}
						step="any"
						value={itemPerMinute ?? 0}
						onChange={(event) => {
							onChange({
								selectedItem,
								selectedRecipeName,
								itemPerMinute: event.currentTarget.valueAsNumber || 0,
							});
						}}
					/>
				</label>
			) : null}
		</div>
	);
}
